import { useEffect, useState } from 'react'
import axios from 'axios'
import '../index.css';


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
  
    return (
      <>
        <div className = 'moreWeatherHeading'>
          <p><img src={weatherData?.current?.condition.icon} alt="" /></p>
          <p className='currentTemp'>{weatherData?.current?.temp_c}°</p>
          <p>{weatherData?.current?.condition?.text}</p>
          <p>Feels like {weatherData?.current?.feelslike_c}°</p>
        </div>
      </>
    )
}   

export default MoreWeatherHeading