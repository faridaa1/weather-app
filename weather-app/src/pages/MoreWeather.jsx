import Navbar from '../components/Navbar';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MoreWeatherHeading from '../components/MoreWeatherHeading';
import HourlyWeather from '../components/HourlyWeather';
import '../index.css';

const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

function MoreWeather() {
    const [location] = useState("London");
    const [weatherData, setWeatherData] = useState(null);
    
    async function getWeather(){
        try {
            const response = await axios.get(baseURL,{params:{q:location}});
            setWeatherData(response.data);
            console.log(response.data);
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {getWeather();}, []);
    
    return (
        <div id = "more-weather">
            <MoreWeatherHeading location={location}/>
            <HourlyWeather location={location}/>
            <Navbar />
        </div>
    )
}   

export default MoreWeather