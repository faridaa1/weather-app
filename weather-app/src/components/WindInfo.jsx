import StatusBar from "./StatusBar"
import { Link } from "react-router-dom";
import WeatherData from "./WeatherData";


function WindInfo({weatherData}) {
  let windSpeedUnit = localStorage.getItem("Wind Speed");

  return (
    <>
    <Link to={`/windspeedmap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&weatherData=${encodeURIComponent(JSON.stringify(weatherData))}`}>
    <div className="info-box">
        <div id = "wind-info" className="info-box-text">
          <p className="info-box-title">Wind</p>
          {windSpeedUnit == "km/h" ? (
            <p className='info-box-value'>
            <WeatherData
          messageBefore={""}
          alertToGet = {"windSpeedAlert"} 
          comparator = {weatherData?.current?.wind_kph}
          comparedAgainst = {"windSpeed"}
          extraMessage = {"kmh"}
          />
            </p>
          ) : (
            <p className='info-box-value'>
            <WeatherData
          messageBefore={""}
          alertToGet = {"windSpeedAlert"} 
          comparator = {weatherData?.current?.wind_mph}
          comparedAgainst = {"windSpeed"}
          extraMessage = {"mph"}
          />
            </p>
          )}
        </div>

      <StatusBar value={windSpeedUnit == "km/h" ? (weatherData?.current?.wind_kph) : (weatherData?.current?.wind_mph) } maxValue={windSpeedUnit == "km/h" ? (93) : (58)} />
    </div>
    </Link>
    </>
  )

}

export default WindInfo