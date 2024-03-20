// Performing relevant imports
import getHumidity from "../helpers/getHumidity";
import StatusBar from "./StatusBar"
import { Link } from "react-router-dom";

function HumidityInfo({weatherData}) {
//max status at 100%
  return (
    <>
    {/* Link to humidity map with the latitude, longitude and weather data as props */}
    <Link to={`/humiditymap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}`}>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Humidity</p>
        <p className='info-box-value'>
          {/* Retrieving humidity */}
          {getHumidity(weatherData?.current?.humidity)}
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