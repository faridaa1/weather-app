// Importing hooks
import {  useState } from "react";
import { useSearchParams } from "react-router-dom";


// Importing necessary components
import Map from "./Map";
import PrecipitationInfo from "./PrecipitationInfo";
import Navbar from "./Navbar";

// Displays precipitation map
function PrecepitationMap() {
  // Extracting search parameters; needed for WindInfo Component props
  const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));
  const weatherData = JSON.parse(decodeURIComponent(searchParams.get("weatherData")))

  // const currentDate = new Date().toUTCString();
  const currentDate = new Date();
const unixTimeSeconds = Math.floor(currentDate.getTime() / 1000);
  const precipitationURL = 
    "https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13";
//  `https://maps.openweathermap.org/maps/2.0/radar_map/{z}/{x}/{y}?&appid=92d4e1d9e4593238ea606746ee60bf13&tm=${unixTimeSeconds}`

 /* Displays precipitation map by calling the Map component, and adds the precipiration info box alongside it for users
  to be aware of the precipitation level when opening the map */
  return (
    <>
      <Map longitude = {longitude} latitude= {latitude} url = {precipitationURL} />
      <div className="map-info-box">
        <PrecipitationInfo weatherData={weatherData}/>
      </div>

       {/* Defining a key for the wind map, so users can see what the different intensities of colours mean */}
       <div className="scale-container">
          <div>Precipitation (mm/h)</div>
          <div className="gradient-container">
              <div className="scale">
                {/* Used to indicate wind speed in m/s */}
                <div>0</div>
                <div>0.5</div>
                <div>3</div>
                <div>6</div>
                <div>12</div>
                <div>25</div>
                <div>50</div>
                <div>100</div>
              </div>
              <div className="gradient-line"></div>
            </div>
        </div>


      <Navbar/>
    </>
  );
}

export default PrecepitationMap;