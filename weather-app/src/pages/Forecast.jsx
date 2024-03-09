import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { LocationContext } from './Home';
import ForecastDetails from '../components/ForecastDetails';


function Forecast() {

    const location = useContext(LocationContext);

    console.log(location);

    const [loc, setLoc] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [weatherData, setWeatherData] = useState(null)

    // const baseURL = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/london?unitGroup=us&key=UNCZW366LC78U9FRJG55E2H6Q&contentType=json"
    
    // async function getWeather(location)  {
    //   try {
    //     const res = await axios.get(baseURL, {params: {q:location, days:14, alert:'no'}})
    //     setWeatherData(res.data)
    //     console.log(res.data)
    //   }catch(error) {
    //     console.error(error)
    //   } finally {
    //     setIsLoading(false)
    //   }
    // }

    // function onLocationSucess (position) {
    //   console.log(position)
    //   const { latitude, longitude } = position.coords;
    //   setLoc(`${latitude}, ${longitude}`);
    // }
    
    // function noLocationError (error) {
    //   console.log(error)
    //   setLoc('Manchester')       
    // }

    // function getLocation() {
    //   navigator.geolocation.getCurrentPosition(onLocationSucess,noLocationError)
    // }

    // useEffect(() => {
    //   getLocation();
    // // eslint-disable-next-line react-hooks/exhaustive-deps
    // },[])
    
    // useEffect(() => {
    //   if (loc) {
    //     console.log("Location updated:", loc);
    //     getWeather(loc)
    //   }
    // }, [loc]);


    return (
        <div className = "forecastContainer">
            <h1 className='forecastHeader'>Forecast</h1>
            <div>
                <ForecastDetails/>
            </div>
        </div>
    )
}   

export default Forecast;