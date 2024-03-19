// Performing required imports
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Map from "./Map";
import SimpleWeatherInfoBox from "./SimpleWeatherInfoBox";
import Navbar from "./Navbar";
import getTemperatureScaleUnit from "../helpers/getTemperatureScaleUnit";

// Displays simple weather map, consistin of temperature
function SimpleWeatherMap() {
  
  // Extracting search parameters; needed for SimpleWeatherInf Component props
  const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));
  const [tempc] = useState(searchParams.get("tempc"));
  const [tempf] = useState(searchParams.get("tempf"));
  const [conditionText] = useState(searchParams.get("conditionText"));
  const [locationName] = useState(searchParams.get("locationName"));

  // URL for temperature layer
  const tempURL =
    "https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13"

  // Setting unit to display to user
  let unit = localStorage.getItem("temperature") === "Celcius" ? "C" : "F"

  // Defining structure of simple weather map
  return (
    <>
      {/* Calling the map component to create the map */}
      <Map longitude = {longitude} latitude= {latitude} url={tempURL} />
      <div className="map-info-box">
        <SimpleWeatherInfoBox 
        latitude={latitude} 
        longitude={longitude} 
        tempc={tempc} 
        tempf= {tempf} 
        conditionText={conditionText}
        locationName={locationName}
        />
      </div>

      {/* Defining a key for the wind map, so users can see what the different intensities of colours mean */}
      <div className="scale-container">
          <div>Temperature (°{unit})</div>
          <div className="gradient-container">
              <div className="simple-weather-scale scale">
                {/* Get wind speed scale values */}
                {
                  getTemperatureScaleUnit(
                    [-40, -20, 0, 20, 40]
                  )
                }
              </div>
              <div className="simple-weather-gradient gradient-line"></div>
            </div>
        </div>
      <Navbar />
    </>
  );
}

export default SimpleWeatherMap;
