import { useEffect, useState } from 'react'
import axios from 'axios'
import '../index.css';
import getIconPath from '../helpers/getIconPath'
import WeatherData from './WeatherData';



function MoreWeatherHeading({location}) {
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
    
    let temperatureUnit = localStorage.getItem("Temperature");
  
    return (
      <>
        <div className = 'moreWeatherHeading'>
          <div>
            <img className = 'moreWeatherIcon' src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())} alt="" />
            </div>
          <div>
            {temperatureUnit === "Celcius" ? (
              <p className='moreWeatherTemp'>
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
              <p className='moreWeatherTemp'>
                <WeatherData
              messageBefore = {""}
              alertToGet = {"temperatureAlert"} 
                comparator = {weatherData?.current?.temp_f}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                </p>
            )}
            <p className='moreWeatherCondition'>{weatherData?.current?.condition?.text}</p>

            { temperatureUnit === "Celcius" ? (
              
              <p className='moreWeatherFeelsLike'>
                Feels like l
              <WeatherData
              messageBefore = {" "}
              alertToGet = {"temperatureAlert"} 
              comparator = {weatherData?.current?.feelslike_c}
              comparedAgainst = {"temperature"}
              extraMessage = {"°"}
              />
              </p>

            ) : (

              <p className='moreWeatherFeelsLike'>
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

export default MoreWeatherHeading