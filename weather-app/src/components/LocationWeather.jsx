import { useEffect, useState } from "react"
import axios from 'axios'

function LocationWeather({location}) {
  
  const [weatherData, setWeatherData] = useState(null)
  let temperatureUnit = localStorage.getItem("temperature");

  const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

  async function getWeather()  {
    try {
      const res = await axios.get(baseURL, {params: {q:location, days:2, alert:'no'}})
      setWeatherData(res.data)
      console.log(res.data)
    }catch(error) {
      console.error(error)
    } 
  }

  useEffect(() => {
    console.log(location);
    getWeather();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[location])

    return (
        <div className="location-weather-box">
          <div className="location-weather-loc-info">
            <p className="location-weather-city">{weatherData?.location?.name}</p>
            <p className="location-weather-item-country">{weatherData?.location?.country}</p>
          </div>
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



export default LocationWeather