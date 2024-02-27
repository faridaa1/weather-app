import { useEffect, useState } from 'react';
import MainWeather from '../components/MainWeather'
import Navbar from '../components/Navbar'
import SimpleHourlyWeather from '../components/SimpleHourlyWeather';
import axios from 'axios';

function Home() {

    const [loc, setloc] = useState('Essex')
    const [isGettingLoc, setIsGettingLoc] = useState(false)
    const [weatherData, setWeatherData] = useState(false)

    const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"
  
    async function getWeather(location)  {
      try {
        const res = await axios.get(baseURL, {params: {q:location, days:1, alert:'no'}})
        setWeatherData(res.data)
        console.log(res.data)
      }catch(error) {
        console.error(error)
      }
    }

    function onLocationSucess (position) {
      console.log(position)
      setloc(`${position.coords.latitude}, ${position.coords.longitude}`)
      console.log(loc)
      setIsGettingLoc(false)
    }
    
    function noLocationError (error) {
      setloc(`London`)
      console.log(loc)
      console.log(error)
      setIsGettingLoc(false)       
    }

    useEffect(() => {
      setIsGettingLoc(true)
      navigator.geolocation.getCurrentPosition(onLocationSucess, noLocationError);
    },[])
    
    useEffect(() => {
      if (loc) {
        console.log("Location updated:", loc);
        getWeather(loc)
      }
    }, [loc]);

    return (
      <>
          <h1>Homepage</h1>
            <br />
            {isGettingLoc ? <p>Loading...</p> : <MainWeather weatherData={ weatherData } />}
            <br />
            <SimpleHourlyWeather weatherData={ weatherData }/>
            <br />
            <Navbar />
        </>
    )
}   

export default Home