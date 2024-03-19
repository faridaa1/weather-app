// Performing necessary imports
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import getWindSpeedScaleUnit from "../helpers/getWindSpeedScaleUnit";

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

  // Setting unit to display to user
  let unit = localStorage.getItem("windSpeed") === "km/h" ? "km/h" : "mph"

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
          <div>Wind Speed ({unit})</div>
          <div className="gradient-container">
              <div className="scale">
                {/* Get wind speed scale values */}
                {
                  getWindSpeedScaleUnit(
                    [0, 2, 3, 6, 12, 25, 50, 100]
                  )
                }
              </div>
              <div className=" wind-speed-gradient gradient-line"></div>
            </div>
        </div>
      <Navbar/>
    </>
  );
}