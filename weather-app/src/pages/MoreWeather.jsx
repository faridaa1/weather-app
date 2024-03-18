// Immporting required dependencies
import  { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

// Importing required components
import MoreWeatherHeading from '../components/MoreWeatherHeading';
import HourlyWeather from '../components/HourlyWeather';
import Navbar from '../components/Navbar';

export default function MoreWeather({currentWeatherURL, forecastURL}) {
    // currentWeather/forecastURLs passed as props to avoid repetition of same link in differnt components
    
    // Retrive location value from search parameter
    const [searchParams] = useSearchParams()
    const [location] = useState(searchParams.get("loc"));

    // Displays overall page
    return (
        // Making calls to components, passing location as a prop
        <div className = "more-weather">
            <MoreWeatherHeading location={location} currentWeatherURL={currentWeatherURL}/>
            <HourlyWeather location={location} forecastURL={forecastURL}/>
            <Navbar/>
        </div>
    )
}   