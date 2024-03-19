import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Map from "./Map";
import SimpleWeatherInfoBox from "./SimpleWeatherInfoBox";
import Navbar from "./Navbar";

function SimpleWeatherMap() {
  const [searchParams] = useSearchParams();
  const [latitude] = useState(searchParams.get("latitude"));
  const [longitude] = useState(searchParams.get("longitude"));
  const weatherData = JSON.parse(decodeURIComponent(searchParams.get("weatherData")))

  const temp_URL =
    "https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=92d4e1d9e4593238ea606746ee60bf13";

    const gradientStyle = {
      backgroundImage: "linear-gradient(to right, rgb(159, 85, 181) 0%, rgb(44, 106, 187) 8.75%, rgb(82, 139, 213) 12.5%, rgb(103, 163, 222) 18.75%, rgb(142, 202, 240) 25%, rgb(155, 213, 244) 31.25%, rgb(172, 225, 253) 37.5%, rgb(194, 234, 255) 43.75%, rgb(255, 255, 208) 50%, rgb(254, 248, 174) 56.25%, rgb(254, 232, 146) 62.5%, rgb(254, 226, 112) 68.75%, rgb(253, 212, 97) 75%, rgb(244, 168, 94) 82.5%, rgb(244, 129, 89) 87.5%, rgb(244, 104, 89) 93.75%, rgb(244, 76, 73) 100%)",
      width: "260px",
      zIndex: 1000
    };

    return (
    <>
      <Map longitude = {longitude} latitude= {latitude} url={temp_URL} />
      <div className="mapInfoBox"><SimpleWeatherInfoBox weatherData={weatherData}/></div>
      <div class="scale-gradient">
        <div class="scale-dividers">
          <div>-40</div><div>-20</div>
          <div>0</div><div>20</div>
          <div>40</div>
        </div>
        <div class="horizontal-gradient-line">
        </div>
      </div>
      <Navbar />
    </>
  );
}

export default SimpleWeatherMap;
