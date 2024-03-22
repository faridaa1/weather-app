// Importing required component
import ForecastDetails from '../components/ForecastDetails';
import HelpIcon from '../components/HelpIcon';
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

    let helpmessage = [];
    if (isMobileView) {
        helpmessage.push('Select the forecast buttons for extra weather information')
    } 

    helpmessage.push(
    <span key = {0} className='help-messages'>
        Key
        <div className='key-item'>
            <img src="/src/assets/forecastIcons/sunrise.svg" alt="" /> 
            <p>Sunrise</p>
        </div>
        <div className='key-item'>
            <img src="/src/assets/forecastIcons/sunset.svg" alt="" />
            <p>Sunset</p>
        </div>
        <div className='key-item'>
            <img src="../src/assets/forecastIcons/windspeed.svg" alt="Wind Speed" /> 
            <p>Wind Speed</p>
        </div>
        <div className='key-item'>
            <img src="../src/assets/forecastIcons/precipitation.svg" alt="Precipitation" />
            <p>Precipitation</p>
        </div>
        <div className='key-item'>
            <img src="../src/assets/forecastIcons/humidity.svg" alt="Humidity" />
            <p>Humidity</p>
        </div>
    </span>)
    // Setting structure of page
    return (
        <div className = "forecast-container">
            <div className='forecast-header'>
                <h1>Forecast</h1>
                {/* Adding message to make it clearer to the user that the buttons are clickable (only in mobile view) */}
                <HelpIcon messages={helpmessage}/>
            </div>
            <div>
                <ForecastDetails weatherData={ weatherData } getWeather={getWeather} isMobileView = {isMobileView}/>
            </div>
            <Navbar/>
        </div>
    )
}   