// Importing relevant components
import { useEffect, useState } from "react"
import axios from 'axios'

export default function LocationWeather({location}) {
  
  const [weatherData, setWeatherData] = useState(null)
  let temperatureUnit = localStorage.getItem("temperature");

  const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

  //fetches the weather data from the weather api
  async function getWeather()  {
    try {
      const res = await axios.get(baseURL, {params: {q:location, days:2, alert:'no'}})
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
          {/* if the temperature unit is set to Celcius, display the temperature in Celcius, else display it in Fahrenheit */}
          <div className="location-weather-info">
            {temperatureUnit === "Celcius" ? (
            <p className="location-weather-item-temp">{weatherData?.current?.temp_c}°</p>
            ) : (
            <p className="location-weather-item-temp">{weatherData?.current?.temp_f}°</p>
            )}
            <p className="location-weather-item-text">{weatherData?.current?.condition.text}</p>
          </div>
        </div>
    )
}