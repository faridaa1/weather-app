import React, { useEffect, useState, useContext } from 'react';
import MainWeather from '../components/MainWeather'
import SimpleHourlyWeather from '../components/SimpleHourlyWeather';
import axios from 'axios';
import WindInfo from '../components/WindInfo';
import HumidityInfo from '../components/HumidityInfo';
import PrecipitationInfo from '../components/PrecipitationInfo';
import '../index.css'
import SafetyInfo from '../components/SafetyInfo';
import UVModal from '../components/UVModal.jsx';
import AlertModal from '../components/AlertModal.jsx';
import Navbar from '../components/Navbar.jsx';

export const LocationContext = React.createContext();

function Home({AQIData}) {

    const [loc, setLoc] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [weatherData, setWeatherData] = useState(null)
    const [openUVModal, setOpenUVModal] = useState(false)
    const [openAlertModal, setOpenAlertModal] = useState(false)

    const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"
  
    async function getWeather(location)  {
      try {
        const res = await axios.get(baseURL, {params: {q:location, days:2, alerts:'yes'}})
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

    function handleUVButtonClick() {
      setOpenUVModal(!openUVModal)
    }

    function handleAlertButtonClick() {
      setOpenAlertModal(!openAlertModal)
    }

    function handleCurrentLocation() {
      getLocation()
    }

    useEffect(() => {
      if (sessionStorage.getItem('location')) {
        setLoc(sessionStorage.getItem('location'))
      }else {
        getLocation();}
     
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
        <div className='home-page-top'>
          {isLoading ? <p>Loading...</p> : <MainWeather className='home-page-top-weather' weatherData={ weatherData } AQIData = { AQIData } />}
          <button onClick={handleUVButtonClick}>
            <img  className="uv-button-icon" src="../src/assets/buttonIcons/more-info.svg" alt=""/>
          </button>
          <button onClick={handleAlertButtonClick}>
            <img  className="warning-button-icon" src="../src/assets/buttonIcons/warning.svg" alt=""/>
          </button> 
          <button onClick={handleCurrentLocation}>
            <img  className="currentloc-button-icon" src="../src/assets/buttonIcons/current_loc.svg" alt=""/>
          </button>
          <UVModal weatherData={weatherData} aqiData={AQIData} open={openUVModal} onClose={() => setOpenUVModal(false)}/>
          <AlertModal weatherData={weatherData} aqiData={AQIData} open={openAlertModal} onClose={() => setOpenAlertModal(false)}/>
        </div>
        

            {/* <SimpleHourlyWeather weatherData={ weatherData }/> */}
          <div className='home-additional-info'>
            <WindInfo latitude={weatherData?.location?.lat} longitude={weatherData?.location?.lon} windkph={weatherData?.current?.wind_kph} windmph={weatherData?.current?.wind_mph} onMap={false} locationName={weatherData?.location?.name}/>
            <HumidityInfo weatherData={ weatherData }/>
            <PrecipitationInfo latitude={weatherData?.location?.lat} longitude={weatherData?.location?.lon} precipmm={weatherData?.current?.precip_mm} precipin= {weatherData?.current?.precip_in} onMap={false} locationName={weatherData?.location?.name}/>
            <SafetyInfo weatherData={ weatherData }  AQIData = { AQIData }/>
          </div>
        <Navbar/>
      </div>
    )
}   

export default Home