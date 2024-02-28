import Navbar from '../components/Navbar';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MoreWeatherHeading from '../components/MoreWeatherHeading';
import HourlyWeather from '../components/HourlyWeather';

const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

function MoreWeather() {
    const [location] = useState("London");
    const [weatherData, setWeatherData] = useState(null);
    
    async function getWeather(){
        try {
            const response = await axios.get(baseURL,{params:{q:city}});
            setWeatherData(response.data);
            console.log(response.data);
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {getWeather();}, []);
    
    return (
        <>
            <MoreWeatherHeading location={location}/>
            <HourlyWeather location={location} hour = {0}/>
            <HourlyWeather location={location} hour = {1}/>
            <HourlyWeather location={location} hour = {2}/>
            <HourlyWeather location={location} hour = {3}/>
            <HourlyWeather location={location} hour = {4}/>
            <HourlyWeather location={location} hour = {5}/>
            <HourlyWeather location={location} hour = {6}/>
            <HourlyWeather location={location} hour = {7}/>
            <HourlyWeather location={location} hour = {8}/>
            <HourlyWeather location={location} hour = {9}/>
            <HourlyWeather location={location} hour = {10}/>
            <HourlyWeather location={location} hour = {11}/>
            <HourlyWeather location={location} hour = {12}/>
            <HourlyWeather location={location} hour = {13}/>
            <HourlyWeather location={location} hour = {14}/>
            <HourlyWeather location={location} hour = {15}/>
            <HourlyWeather location={location} hour = {16}/>
            <HourlyWeather location={location} hour = {17}/>
            <HourlyWeather location={location} hour = {18}/>
            <HourlyWeather location={location} hour = {19}/>
            <HourlyWeather location={location} hour = {20}/>
            <HourlyWeather location={location} hour = {21}/>
            <HourlyWeather location={location} hour = {22}/>
            <HourlyWeather location={location} hour = {23}/>
            <Navbar />
        </>
    )
}   

export default MoreWeather