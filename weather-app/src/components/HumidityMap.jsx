import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import MapComponent from "./MapComponent";


export default function HumidityMap() {
    const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));


  const wind_speed_URL =
    "https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13";

return(

    <MapComponent latitude={latitude} longitude={longitude} url = {wind_speed_URL}/>
    
)
}