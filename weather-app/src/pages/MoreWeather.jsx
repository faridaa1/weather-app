import Navbar from '../components/Navbar';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MoreWeatherHeading from '../components/MoreWeatherHeading';
import DailyWeather from '../components/DailyWeather';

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
            <DailyWeather location={location} hour = {0}/>
            <DailyWeather location={location} hour = {1}/>
            <DailyWeather location={location} hour = {2}/>
            <DailyWeather location={location} hour = {3}/>
            <DailyWeather location={location} hour = {4}/>
            <DailyWeather location={location} hour = {5}/>
            <DailyWeather location={location} hour = {6}/>
            <DailyWeather location={location} hour = {7}/>
            <DailyWeather location={location} hour = {8}/>
            <DailyWeather location={location} hour = {9}/>
            <DailyWeather location={location} hour = {10}/>
            <DailyWeather location={location} hour = {11}/>
            <DailyWeather location={location} hour = {12}/>
            <DailyWeather location={location} hour = {13}/>
            <DailyWeather location={location} hour = {14}/>
            <DailyWeather location={location} hour = {15}/>
            <DailyWeather location={location} hour = {16}/>
            <DailyWeather location={location} hour = {17}/>
            <DailyWeather location={location} hour = {18}/>
            <DailyWeather location={location} hour = {19}/>
            <DailyWeather location={location} hour = {20}/>
            <DailyWeather location={location} hour = {21}/>
            <DailyWeather location={location} hour = {22}/>
            <DailyWeather location={location} hour = {23}/>
            <Navbar />
        </>
    )
}   

export default MoreWeather