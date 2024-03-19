import StatusBar from "./StatusBar"
import WeatherData from "./WeatherData"
import { Link } from "react-router-dom";

function HumidityInfo({weatherData}) {
//max status at 100%
  return (
    <>
    {/* Link to humidity map with the latitude, longitude and weather data as props */}
    <Link to={`/humiditymap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&weatherData=${encodeURIComponent(JSON.stringify(weatherData))}`}>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Humidity</p>
        <p className='info-box-value'>
          {/* pass humidity value to WeatherData component */}
            <WeatherData
          messageBefore={""}
          alertToGet = {"humidityAlert"} 
          comparator = {weatherData?.current?.humidity}
          comparedAgainst = {"humidity"}
          extraMessage = {"%"}
          />
            </p>
      </div>
      
      {/* pass humidity value to StatusBar component */}
      <StatusBar value={weatherData?.current?.humidity} maxValue={100} />
    </div>
    </Link>
    </>
  )

}

export default HumidityInfo