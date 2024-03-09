import { useEffect, useState } from 'react'
import axios from 'axios'
import '../index.css';
import getIconPath from '../helpers/getIconPath'



function MoreWeatherHeading({location, hour}) {
    const [weatherData, setWeatherData] = useState()
    // const [location, setLocation] = useState('London')
  
    const baseURL = "https://api.weatherapi.com/v1/current.json?key=5f021a62c670420fac0160738241902&aqi=no"
  
    async function getWeather(location)  {
      try {
        const res = await axios.get(baseURL, {params: {q:location}})
        setWeatherData(res.data)
        console.log(res.data)
      }catch(error) {
        console.error(error)
      }
    }
  
    useEffect(() => {
      getWeather(location);
    },[]) 
    let temperatureUnit = sessionStorage.getItem("Temperature");
    let windSpeedUnit = sessionStorage.getItem("Wind Speed");
    let precipitationUnit = sessionStorage.getItem("Precipitation");
    

  
    return (
      <>
        <div className = 'moreWeatherHeading'>
          <div>
            <img className = 'moreWeatherIcon' src={getIconPath(weatherData?.current?.condition?.text)} alt="" />
            </div>
          <div>
            {temperatureUnit === "Celcius" ? (
              <p className='moreWeatherTemp'>{weatherData?.current?.temp_c}°</p>
            ) : (
              <p className='moreWeatherTemp'>{weatherData?.current?.temp_f}°</p>
            )}
            <p className='moreWeatherCondition'>{weatherData?.current?.condition?.text}</p>

            { temperatureUnit === "Celcius" ? (
            <p className='moreWeatherFeelsLike'>Feels like {weatherData?.current?.feelslike_c}°</p> 
            ) : (
            <p className='moreWeatherFeelsLike'>Feels like {weatherData?.current?.feelslike_f}°</p> 
            )}
          </div>
        </div>
      </>
    )
}   

export default MoreWeatherHeading