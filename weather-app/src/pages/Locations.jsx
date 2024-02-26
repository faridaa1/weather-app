import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'
import axios from 'axios'


function Locations() {
    const [weatherData, setWeatherData] = useState()
    const [location, setLocation] = useState('London')
  
    const baseURL = "https://api.weatherapi.com/v1/current.json?key=5f021a62c670420fac0160738241902&aqi=no"
  
    async function getWeather(loc)  {
      const res = await axios.get(baseURL, {params: {q:loc}})
      setWeatherData(res.data)
      console.log(res.data)
    }
  
    function onLocationSucess (position) {
      console.log(position)
      setLocation(`${position.coords.latitude}, ${position.coords.longitude}`)
      // setLocation(loc => {
      //   getWeather(loc)
      //   return loc
      // })
      getWeather(`${position.coords.latitude}, ${position.coords.longitude}`)
  
    }
  
    function noLocationError (error) {
      console.log(error)
      getWeather()
    }
  
    useEffect(() => {
      navigator.geolocation.getCurrentPosition(onLocationSucess, noLocationError);
    },[]) 
  
  
    return (
      <>
        <div>
          <input type="text" value={location} onChange={e => setLocation(e.target.value)}/>
          <button onClick={_ => getWeather(location)}>Get Weather</button>
        </div>
      </>
    )
}   

export default Locations