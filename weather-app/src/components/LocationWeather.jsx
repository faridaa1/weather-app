// Importing relevant components
import { useEffect, useState } from "react"
import axios from 'axios'
import getTemperature from "../helpers/getTemperature"
import Loading from "./Loading"

// Defines structure of LocationWeather
export default function LocationWeather({location, forecastURL}) {
  
  // Display data once available
  if (forecastURL) {
    const [weatherData, setWeatherData] = useState(null)

    //fetches the weather data from the weather api
    async function getWeather()  {
      try {
        const res = await axios.get(forecastURL, {params: {q:location, days:2, alert:'no'}})
        setWeatherData(res.data)
        console.log(res.data)
      }catch(error) {
        console.error(error)
      } 
    }

    //fetches the weather data when the location changes
    useEffect(() => {
      console.log(location);
      getWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[location])

    //if the weather data is not fetched yet, display a loading message
    return (
        <div className="location-weather-box">
          <div className="location-weather-loc-info">
            <p className="location-weather-city">{weatherData?.location?.name}</p>
            <p className="location-weather-item-country">{weatherData?.location?.country}</p>
          </div>
          {/* Displaying data */}
          <div className="location-weather-info">
            <p className="location-weather-item-temp">
              {getTemperature(weatherData?.current?.temp_c, weatherData?.current?.temp_f)}
            </p>
            <p className="location-weather-item-text">{weatherData?.current?.condition.text}</p>
          </div>
        </div>
      )
  } else {
    // Display loading screen while waiting for data fetch
    return (
      <Loading/>
    )
  }
}