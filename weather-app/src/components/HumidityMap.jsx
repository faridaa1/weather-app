// Performing necessary imports
import Navbar from "./Navbar";
import React, { useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
import pinIcon from '../assets/pin-icon.png'
import { useSearchParams } from "react-router-dom";

// Defines layout of humidity map
export default function HumidityMap() {
    
    // Extracting longitude and latitude so the map can start from the user's current locatio
    const [searchParams] = useSearchParams();
    const [latitude] = useState(searchParams.get("latitude"));
    const [longitude] = useState(searchParams.get("longitude"));

    const apiKey = '3e0aab19c8445456b3dc8ec892d6bd15';

    // useRef used to preserve map's value consistently as it doesn't requirechanges when rerendering
    const mapRef = useRef(null);

    // State to store the latest humidity
    const [humidity, setHumidity] = useState(''); 

    // Creating icon for pin
    const customMarkerIcon = new L.Icon({
      iconUrl: pinIcon,
      iconSize: [41, 41],
      iconAnchor: [22, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

    let lastMarker = null;
    useEffect(() => {
        // Ensure the map container is initialized
        if (!mapRef.current) {
            mapRef.current = L.map('humidity-map').setView([latitude,longitude], 13);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            }).addTo(mapRef.current);
        }

        // Click event handler for fetching humidity and adding a marker
        const handleMapClick = async (event) => {
          // Extract latitude and longitude from the event object
          const lat = event.latlng.lat;
          const lng = event.latlng.lng;
      
          if (typeof lat === 'undefined' || typeof lng === 'undefined') {
              console.error("Invalid click coordinates:", lat, lng);
              return; // Exit the function if latitude or longitude are undefined
          }
      
          // API call made to retrieve humidity data
          try {
              const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${apiKey}`;
              const response = await fetch(url);
              
              // Error handling
              if (!response.ok) {
                  throw new Error(`API call failed with status: ${response.status}`);
              }

              const data = await response.json();
              const humidityValue = data.main.humidity;

              // Updating humidity
              setHumidity(`${humidityValue}%`);

              // Verify the response structure
              if (data.main && typeof data.main.humidity !== 'undefined') {

                  // If there is an existing marker, remove it from the map
                  if (lastMarker) {
                    mapRef.current.removeLayer(lastMarker);
                  }

                  // Setting marker coordinates and adding it to the map
                  lastMarker = L.marker([lat, lng], { icon: customMarkerIcon})
                  .bindPopup(`Humidity: ${humidityValue}%`)
                  .addTo(mapRef.current)
                  .openPopup();

                  // Adding classname to pin so its colour can be changed in dark mode
                  lastMarker._icon.classList.add('pin');

              } else {
                  console.error("Humidity data is missing in the response");
              }
          } catch (error) {
              console.error("Error fetching humidity data:", error);
          }
        };

        // Each time the user clicks a new area on the map, the humidity information is fetched
        mapRef.current.on('click', handleMapClick);
    }, []);

    return (
    <div className="humidity-map-container">
    {/* Defining structure of humidity map page */}
      <div id="humidity-map"></div>
      <div className="scale-container">
           <div>Latest Humidity</div>
           <div className="gradient-container">

            {/* Show humidity or indictate to the user that they should click on the map to retrieve the humidity */}
           <div className="scale">{humidity || 'Click on the map to get humidity'}</div>
       </div>
      </div>
      <Navbar/>
    </div>
    );
}


