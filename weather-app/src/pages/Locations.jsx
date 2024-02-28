import { useEffect, useState } from 'react'
import axios from 'axios'

function Locations() {
  const [currentWeather, setCurrentWeather] = useState(0)
  const [location, setLocation] = useState("London")

  const baseURL = "https://api.weatherapi.com/v1/current.json?key=5f021a62c670420fac0160738241902&aqi=no"
  
  async function getWeather() {
    const res = await axios.get(baseURL, {params: {q:location}})
    setCurrentWeather(res.data)
    console.log(res.data)
  }
  useEffect(() => {
    getWeather();
    
  },[])

  return (
    <>
      <div>
        <input value={location} onChange={e => setLocation(e.target.value)}/>
        <button onClick={getWeather}>Search</button>
        <p>{currentWeather?.current?.condition?.text}</p>
        <p>{currentWeather?.current?.temp_c}°</p>
        <img src={`https:${currentWeather?.current?.condition?.icon}`} alt="" />
      </div>

    </>
  )
}   

export default Locations