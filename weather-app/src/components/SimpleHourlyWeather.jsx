import { Link } from "react-router-dom";
import getIconPath from "../helpers/getIconPath"

function SimpleHourlyWeather({weatherData}) {


    // Add the 48 forcasted hours into one array
    let hourlyWeatherCombined = []
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 24; j++) {
        hourlyWeatherCombined.push(weatherData?.forecast?.forecastday[i]?.hour[j]);
      }
    }

    
    console.log(hourlyWeatherCombined)
    const hourlyWeatherList = [] //array to store the hourly weather items
    let currentTime = new Date().getHours()

    // Loop through the hourly weather data and add it to the hourlyWeatherList array
    for (let i=currentTime; i < currentTime+24; i++) {
      let date = new Date(hourlyWeatherCombined[i]?.time)
      //render the hourly weather items
      hourlyWeatherList.push(<li className="hourly-weather-item" key={`hour-${i}`}>
        <div className="hourly-weather-item-container">
          <img className="hourly-weather-item-icon" src={getIconPath(String(hourlyWeatherCombined[i]?.condition?.text).toLowerCase().trim())} alt=""/>
          <div className="hourly-weather-item-text">
            {/* display the hour and the weather condition, formatted to 2 digits */}
            {<p className="hourly-weather-item-hour">{`${date.getHours().toString().padStart(2,0)}:00`}</p>}
            {<p className="hourly-weather-item-info">{hourlyWeatherCombined[i]?.condition?.text}</p>}
          </div>
        </div>
        </li>)
    }

    return (
      // Link to moreWeather with the location data as props
      <Link className="hourly-weather-container" to={`/moreWeather?loc=${weatherData?.location?.name}`}>
        <ul className="hourly-weather-list">
          {hourlyWeatherList}
        </ul>
      </Link>

    )
    
  }

export default SimpleHourlyWeather