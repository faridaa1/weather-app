// Immporting required dependencies
import  { useState, useEffect } from 'react';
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

    /* Variable used to keep track of whether the screen meets the dimesnions of our mobile view
     If so, we can include the modal information on the current page so each hourly weather item is
     on one line */
    const [isMobileView, setIsMobileView] = useState(false);

    // Function updates isMobileView state based on window width
    const updateIsMobileView = () => {
        setIsMobileView(window.innerWidth <= 768);
    };

    // Update isMobileView state when component mounts, and the window resizes
    useEffect(() => {
        updateIsMobileView();

        // Resize listens for when window is resized
        window.addEventListener("resize", updateIsMobileView);
        // return () => {
        // window.removeEventListener("resize", updateIsMobileView);
        // };
    }, []);

    // Displays overall page
    return (
        // Making calls to components, passing location as a prop
        <div className = "more-weather">
            <MoreWeatherHeading location={location} currentWeatherURL={currentWeatherURL} isMobileView={isMobileView}/>
            <HourlyWeather location={location} forecastURL={forecastURL} isMobileView={isMobileView}/>
            <Navbar/>
        </div>
    )
}   