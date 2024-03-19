// Perfoming imports to use later in the code
import {  useState } from "react";
import { useSearchParams } from "react-router-dom";

// Importing necessary components
import Map from "./Map";
import PrecipitationInfo from "./PrecipitationInfo";
import Navbar from "./Navbar";

// Displays precipitation map
export default function PrecepitationMap() {

  // Extracting search parameters; needed for PrecipitationInfo Component props
  const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));
  const [precipmm] = useState(searchParams.get("precipmm"));
  const [precipin] = useState(searchParams.get("precipin"));
  const [locationName] = useState(searchParams.get("location"));

  // URL for precipitation layer
  const precipitationURL = 
    "https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13";

 /* Displays precipitation map by calling the Map component, and adds the precipiration info box alongside it for users
  to be aware of the precipitation level when opening the map */
  return (
    <>
      <Map longitude = {longitude} latitude= {latitude} url = {precipitationURL} />
      <div className="map-info-box">
        <PrecipitationInfo 
        latititue={latitude}
        longitude={longitude}
        precipin={precipin}
        precipmm={precipmm}
        onMap={true}
        locationName={locationName}/>
      </div>

       {/* Defining a key for the wind map, so users can see what the different intensities of colours mean */}
       <div className="scale-container">
          <div>Precipitation (mm/h)</div>
          <div className="gradient-container">
              <div className="scale">
                {/* Used to indicate precipitation in mm/h */}
                <div>0</div>
                <div>0.5</div>
                <div>1</div>
                <div>2</div>
                <div>4</div>
                <div>8</div>
                <div>16</div>
                <div>32</div>
              </div>
              <div className="precipitation-gradient gradient-line"></div>
            </div>
        </div>
      <Navbar/>
    </>
  );
}