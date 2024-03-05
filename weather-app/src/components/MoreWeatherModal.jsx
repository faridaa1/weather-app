import { useEffect, useState } from 'react'
import axios from 'axios'
import '../index.css';

function MoreWeatherModal({location, closeModalHour}) {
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
  
    useEffect(() => {getWeather(location);},[]) 
  
    return (
      <div className='modalBackground'>
        <div className='modalContainer'>
            <div className='closeModal'>
                <button onClick={() => closeModalHour(false)}>X</button>
            </div>
            <div className='modalTitle'>
                <h1>Title?</h1>
            </div>
            <div className='modalBody'>
                <p>wind, humidity, temp etc.</p>
            </div>
            <div className='modalFooter'>
                <button>Cancel</button>
                <button>Continue</button>
            </div>
        </div>
      </div>
    )
}   

export default MoreWeatherModal