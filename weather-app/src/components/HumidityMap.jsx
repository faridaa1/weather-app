import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Map from "./Map";
import HumidityInfo from "./HumidityInfo";
import Navbar from "./Navbar";

// Displays humidity map
export default function HumidityMap() {
    const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));
  const weatherData = JSON.parse(decodeURIComponent(searchParams.get("weatherData")))


  // const wind_speed_URL = "https://www.ventusky.com/?p={z};{x};{y}&l=humidity"
  const wind_speed_URL = "https://www.ventusky.com/?p=29.49;26.36;8&l=humidity&t=20240318/03&src=link"
    // "https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13";

return(
  <>
    {/* Calling the map component to create the map */}
    <Map latitude={latitude} longitude={longitude} url = {wind_speed_URL}/>
    <div className="mapInfoBox"><HumidityInfo weatherData={weatherData}/></div>
    <Navbar/>
  </>
    
)
}