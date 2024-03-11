import React, { useEffect, useState, useContext } from 'react';
import MainWeather from '../components/MainWeather'
import SimpleHourlyWeather from '../components/SimpleHourlyWeather';
import axios from 'axios';
import WindInfo from '../components/WindInfo';
import HumidityInfo from '../components/HumidityInfo';
import PrecipitationInfo from '../components/PrecipitationInfo';
import '../index.css'
import SafetyInfo from '../components/SafetyInfo';

export const LocationContext = React.createContext();

function Home({AQIData}) {

    const [loc, setLoc] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [weatherData, setWeatherData] = useState(null)

    const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"
  
    async function getWeather(location)  {
      try {
        const res = await axios.get(baseURL, {params: {q:location, days:2, alert:'no', aqi:'yes'}})
        setWeatherData(res.data)
        console.log(res.data)
      }catch(error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }

    function onLocationSucess (position) {
      console.log(position)
      const { latitude, longitude } = position.coords;
      setLoc(`${latitude}, ${longitude}`);
    }
    
    function noLocationError (error) {
      console.log(error)
      setLoc('Manchester')       
    }

    function getLocation() {
      navigator.geolocation.getCurrentPosition(onLocationSucess,noLocationError)
    }

    useEffect(() => {
      getLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[])
    
    useEffect(() => {
      if (loc) {
        console.log("Location updated:", loc);
        getWeather(loc)
        sessionStorage.setItem('location',loc)
      }
    }, [loc]);

    return (
      <div className='home-page'>
          {isLoading ? <p>Loading...</p> : <MainWeather weatherData={ weatherData } AQIData = { AQIData } />}
            <SimpleHourlyWeather weatherData={ weatherData }/>
          <div className='home-additional-info'>
            <WindInfo weatherData={ weatherData }/>
            <HumidityInfo weatherData={ weatherData }/>
            <PrecipitationInfo weatherData={ weatherData }/>
            <SafetyInfo weatherData={ weatherData }  AQIData = { AQIData }/>
          </div>
      </div>
    )
}   

export default Home