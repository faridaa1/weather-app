// Performing required imports
import React, { useEffect, useState } from 'react';
import MainWeather from '../components/MainWeather'
import axios from 'axios';
import WindInfo from '../components/WindInfo';
import HumidityInfo from '../components/HumidityInfo';
import PrecipitationInfo from '../components/PrecipitationInfo';
import SafetyInfo from '../components/SafetyInfo';
import UVModal from '../components/UVModal.jsx';
import AlertModal from '../components/AlertModal.jsx';
import Navbar from '../components/Navbar.jsx';
import Loading from '../components/Loading.jsx';
import HelpIcon from '../components/HelpIcon.jsx';

export const LocationContext = React.createContext();

// Home page
export default function Home({AQIData}) {

    const [loc, setLoc] = useState(null) // stores location of the user
    const [isLoading, setIsLoading] = useState(false) // stores loading state of data from API
    const [weatherData, setWeatherData] = useState(null) // stores weather data retrieeved from API
    const [openUVModal, setOpenUVModal] = useState(false) // state for the UV modal (open/closed)
    const [openAlertModal, setOpenAlertModal] = useState(false) // state for the alert modal (open/closed)

    //url for the weather api including the api key
    const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

    //fetches the weather data from the weather api given the location, days and alerts parameters
    async function getWeather(location)  {
      try {
        console.log("hee")
        HTMLFormControlsCollection
        const res = await axios.get(baseURL, {params: {q:location, days:2, alerts:'yes'}})
        setWeatherData(res.data)
      }catch(error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }

    //called when location is fetched successfully. Sets the location to the user's location
    function onLocationSucess (position) {
      const { latitude, longitude } = position.coords;
      setLoc(`${latitude}, ${longitude}`);
    }
    
    //called when location is not fetched successfully. Sets the location to London
    function noLocationError (error) {
      setLoc('Manchester')       
    }
    
    //gets the location of the user form the browser
    function getLocation() {
      //call back functions for when the location is fetched successfully and when it is not
      navigator.geolocation.getCurrentPosition(onLocationSucess,noLocationError)
    }

    //handles the click event for the UV button
    function handleUVButtonClick() {
      setOpenUVModal(!openUVModal)
    }

    //handles the click event for the alert button
    function handleAlertButtonClick() {
      setOpenAlertModal(!openAlertModal)
    }

    //handles the click event for the current location button
    function handleCurrentLocation() {
      getLocation()
    }

    //fetches the weather data from local storage on first render if the location in local storage is not null. 
    //else, fetches the location from the browser 
    useEffect(() => {
      if (sessionStorage.getItem('location') !== "undefined" && sessionStorage.getItem("location") !== null) {
        setLoc(sessionStorage.getItem('location'))
      } else {
        getLocation();}
     
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[])
    
    //fetches the weather data when the location changes, if location is not null
    useEffect(() => {
      if (loc) {
        getWeather(loc)
        sessionStorage.setItem('location',loc)
      }
    }, [loc]);
    
    return (
      <div className='home-page'>
        <div className='home-page-top'>
          {isLoading ? <Loading/> : <MainWeather className='home-page-top-weather' weatherData={ weatherData } AQIData = { AQIData } />}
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
          <AlertModal weatherData={weatherData} open={openAlertModal} onClose={() => setOpenAlertModal(false)}/>
          
          {/* Adding messages so users are more informed about the application's functionalities */}
          <HelpIcon messages={[
            'Select the Main Weather icon for Simple Weather Map about temperatures',
            'Select the hourly weather container for More Weather information, including precipitation',
            'Select the information boxes below for corresponding maps',
            'Select the \"i"\ button for extra informtion, such as the Air Quality Index',
            'Select the \"!"\ button for alert information',
            'Select the geolocation icon to display the current location\'\s weather',
            'Click the safety messages box for further safety messages (not clickable if there is only 0/1 safety message)'
          ]}/>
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