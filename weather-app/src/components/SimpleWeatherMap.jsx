import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MapComponent from "./MapComponent";

function SimpleWeatherMap() {
  const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));

  console.log(latitude);
  console.log(longitude);

  const temp_URL =
    "https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13";

  return (
    <>
      <MapComponent longitude = {longitude} latitude= {latitude} url={temp_URL} />
    </>
  );
}

export default SimpleWeatherMap;
