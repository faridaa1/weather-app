// Importing relevant dependencies
import { useEffect, useRef } from "react";
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; 

// Used to create map
export default function Map({latitude, longitude, url}) {
    // useRef used to preserve map's value consistently as it doesn't requirechanges when rerendering
    const map = useRef(null);

    /* Initialises map's value if it hasn't been set 
       The view of the map starts with the user's location, making it easier for them to interpret
       the weather conditions wherethey are */
    useEffect(() => {
        // Ensures map is initialised once
        if (!map.current) {
        map.current = L.map('map').setView([latitude,longitude], 13);

        // Adding the openstreepmap to the map, along with the map source
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 20, // Setting maximum zoom for the base tile layer
            
            /* Limiting how much the user can zoom out by; there is a box surroudning the map which
               should be hidden as it is not aesthetic */
            minZoom: 2
        }).addTo(map.current);

        // Adding layer to map
        const layer = L.tileLayer(url, {
            attribution: '&copy; <a href="https://openweathermap.org">OpenWeatherMap</a>',
            maxZoom: 20, 
            minZoom: 2
        })
        layer.addTo(map.current)
        }},[])

    return(
        // Used to render map
        <div id="map"></div>
    )
}