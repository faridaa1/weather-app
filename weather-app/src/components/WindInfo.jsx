import StatusBar from "./StatusBar"
import WindDirection from "./WindDirection"
import { Link } from "react-router-dom";


function WindInfo({weatherData}) {
  let windSpeedUnit = localStorage.getItem("Wind Speed");

  return (
    <>
    <Link to={`/windspeedmap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}`}>
    <div className="info-box">
      <div className = "wind-container">
        <div id = "wind-info" className="info-box-text">
          <p className="info-box-title">Wind</p>
          {windSpeedUnit == "km/h" ? (
          <p className="info-box-value">{weatherData?.current?.wind_kph}km/h</p>
          ) : (
          <p className="info-box-value">{weatherData?.current?.wind_mph}mph</p>
          )}
        </div>
        <div className="windDirectionContainer">
            {<WindDirection direction={weatherData?.current?.wind_degree}/>} 
        </div>
      </div>
      <StatusBar value={windSpeedUnit == "km/h" ? (weatherData?.current?.wind_kph) : (weatherData?.current?.wind_mph) } maxValue={windSpeedUnit == "km/h" ? (93) : (58)} />
    </div>
    </Link>
    </>
  )

}

export default WindInfo