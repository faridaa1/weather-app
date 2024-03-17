// import Map from "ol/Map";
// import View from "ol/View";
// import TileLayer from "ol/layer/Tile";
// import OSM from "ol/source/OSM";
// import { useEffect } from "react";
// import "ol/ol.css";

// export default function MapComponent({ url, styling }) {
//   useEffect(() => {
//     const layer = new TileLayer({
//       preload: Infinity,
//       source: new OSM({
//         url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
//       }),
//     });

//     const map = new Map({
//       target: "map",
//       layers: [layer],
//       view: new View({
//         center: [0, 0],
//         zoom: 0,
//       }),
//     });
//     return () => map.setTarget(null);
//   }, []);

//   return (
//     <>
//       <div
//         style={{ height: "100dvh", width: "100%", position: "relative", zIndex: 0 }}
//         id="map"
//         className="map-container"
//       >
//         <img
//           src={url}
//           alt="img"
//           style={{
//             height: "100dvh",
//             width: "100%",
//             position: "absolute",
//             zIndex: 1,
//           }}
          
//         />
//       </div>
//     </>
//   );
// }


import { useEffect, useRef } from "react";
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; // Import Leaflet CSS


export default function MapComponent({latitude, longitude, url}) {
  const map = useRef(null);


  useEffect(() => {
    if (!map.current) {
    map.current = L.map('map').setView([latitude,longitude], 13);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18 // Set max zoom level for base tile layer
    }).addTo(map.current);
    const windSpeedLayer = L.tileLayer(url, {
        attribution: '&copy; <a href="https://openweathermap.org">OpenWeatherMap</a>',
        maxZoom: 18,
        id: 'wind'})

        windSpeedLayer.addTo(map.current)
    }},[longitude,latitude])

return(

    <div id="map" style={{ width: "100vw", height: "100vh" }}></div>
    

)
}