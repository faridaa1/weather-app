import {  useState } from "react";
import { useSearchParams } from "react-router-dom";
import MapComponent from "./MapComponent";
import PrecipitationInfo from "./PrecipitationInfo";
import Navbar from "./Navbar";

function PrecepitationMap() {
  const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));
  const weatherData = JSON.parse(decodeURIComponent(searchParams.get("weatherData")))

  console.log(latitude);
  console.log(longitude);

  const precipitation_URL =
    "https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13";

  return (
    <>
      <MapComponent longitude = {longitude} latitude= {latitude} url = {precipitation_URL} />
      <div className="mapInfoBox"><PrecipitationInfo weatherData={weatherData}/></div>
      <Navbar/>
    </>
  );
}

export default PrecepitationMap;