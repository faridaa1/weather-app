// Importing required component
import ForecastDetails from '../components/ForecastDetails';
import Navbar from '../components/Navbar';
import { useState, useEffect } from 'react';

// Page for a 14-day forecast
export default function Forecast({ weatherData, getWeather }) {
    // weatherData passed as prop to ForecastDetails component to display the data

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

    // Setting structure of page
    return (
        <div className = "forecast-container">
            <h1 className='forecast-header'>Forecast</h1>
            <div>
                <ForecastDetails weatherData={ weatherData } getWeather={getWeather} isMobileView = {isMobileView}/>
            </div>
            <Navbar/>
        </div>
    )
}   