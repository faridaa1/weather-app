// Importing necessary dependencies
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

// Importing necessary components
import Map from "./Map";
import WindInfo from "./WindInfo";
import Navbar from "./Navbar";

// Used to display for wind speed map
export default function WindSpeedMap() {

  // Extracting search parameters; needed for WindInfo Component props
  const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));
  const [windkph] = useState(searchParams.get("windkph"));
  const [windmph] = useState(searchParams.get("windmph"));
  const [locationName] = useState(searchParams.get("location"));

  // URL of website wind speed layer is from
  const windSpeedURL = "https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13";

  // Returns the layout of the wind speed page
  return (
    <>
      {/* Provides map with wind speed layer */}
      <Map latitude={latitude} longitude={longitude} url = {windSpeedURL}/>

      {/* Calls WindInfo so the user can see what their location's wind speed is */}
      <div className="map-info-box">
        <WindInfo 
        longitude={longitude}
        latitude={latitude}
        windkph={windkph}
        windmph={windmph}
        onMap={true}
        locationName={locationName}/>
      </div>

      {/* Defining a key for the wind map, so users can see what the different intensities of colours mean */}
      <div className="scale-container">
          <div>Wind Speed (m/s)</div>
          <div className="gradient-container">
              <div className="scale">
                {/* Used to indicate wind speed in m/s */}
                <div>0</div>
                <div>2</div>
                <div>3</div>
                <div>6</div>
                <div>12</div>
                <div>25</div>
                <div>50</div>
                <div>100</div>
              </div>
              <div className=" wind-speed-gradient gradient-line"></div>
            </div>
        </div>
      <Navbar/>
    </>
  );
}