// Importing dependencies
import { useEffect, useState } from 'react'
import axios from 'axios'
import getIconPath from '../helpers/getIconPath'

// Improting required component
import WeatherData from './WeatherData';

export default function MoreWeatherHeading({location, currentWeatherURL}) {
  // Takes in location as a prop to extract its contents
  // currentWeatherURL is the URL for the API call

  location = "reykjavic"
  const [weatherData, setWeatherData] = useState()
  const [error, setError] = useState(false)

  // const apiCurrentWeather = "https://api.weatherapi.com/v1/current.json?key=5f021a62c670420fac0160738241902&aqi=no"

  async function getWeather(location)  {
    try {
      const res = await axios.get(currentWeatherURL, {params: {q:location}})
      setWeatherData(res.data)
    } catch(error) {
      setError(true)
      console.error(error)
    }
  }

  useEffect(() => {
    getWeather(location);
  },[]) 
  
  let temperatureUnit = localStorage.getItem("temperature");

  return (
    <>
    {error & <div>no data</div>}
      <div className = 'more-weather-heading'>
        <div>
          <img className = 'more-weather-icon' src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())} alt="" />
          </div>
        <div>
          {temperatureUnit === "Celcius" ? (
            <p className='more-weather-temp'>
              <WeatherData
              messageBefore = {""}
              alertToGet = {"temperatureAlert"} 
              comparator = {weatherData?.current?.temp_c}
              comparedAgainst = {"temperature"}
              extraMessage = {"°"}
              />
              </p>
          ) : 
          
          (
            <p className='more-weather-temp'>
              <WeatherData
              messageBefore = {""}
              alertToGet = {"temperatureAlert"} 
              comparator = {weatherData?.current?.temp_f}
              comparedAgainst = {"temperature"}
              extraMessage = {"°"}
              />
            </p>
          )}
          <p className='more-weather-condition'>{weatherData?.current?.condition?.text}</p>

          { temperatureUnit === "Celcius" ? (
            
            <p className='more-weather-feels-like'>
              Feels like
            <WeatherData
            messageBefore = {" "}
            alertToGet = {"temperatureAlert"} 
            comparator = {weatherData?.current?.feelslike_c}
            comparedAgainst = {"temperature"}
            extraMessage = {"°"}
            />
            </p>

          ) : (

            <p className='more-weather-feels-like'>
              Feels like
            <WeatherData
            messageBefore = {" "}
            alertToGet = {"temperatureAlert"} 
            comparator = {weatherData?.current?.feelslike_f}
            comparedAgainst = {"temperature"}
            extraMessage = {"°"}
            />
            </p>

          )}
        </div>
      </div>
    </>
  )
}   