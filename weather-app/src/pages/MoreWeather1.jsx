import Navbar from '../components/Navbar';
import React, { useEffect, useState } from 'react';
import axios from 'axios';



const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

function HourlyForecast({hourValue, weatherData})
{
    if (weatherData) {
        const formattedHour = hourValue.toString().padStart(2,'0') // Adds leading 0 to time
        return(
            <div>
                {formattedHour}:00 {/* Displays Time */}
                {weatherData.forecast.forecastday[0].hour[hourValue].temp_c} {/* Displays Temperature */}
                {weatherData.forecast.forecastday[0].hour[hourValue].condition.text} {/* Displays Condition e.g. Rainy, Clear */}
            </div>
        ) }
}
function MoreWeather1() {
    const [city, setCity] = useState("London");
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
            <h1>MoreWeather</h1>
            <HourlyForecast weatherData = {weatherData} hourValue={0} />
            <HourlyForecast weatherData = {weatherData} hourValue={1} />
            <HourlyForecast weatherData = {weatherData} hourValue={2} />
            <HourlyForecast weatherData = {weatherData} hourValue={3} />
            <HourlyForecast weatherData = {weatherData} hourValue={4} />
            <HourlyForecast weatherData = {weatherData} hourValue={5} />
            <HourlyForecast weatherData = {weatherData} hourValue={6} />
            <HourlyForecast weatherData = {weatherData} hourValue={7} />
            <HourlyForecast weatherData = {weatherData} hourValue={8} />
            <HourlyForecast weatherData = {weatherData} hourValue={9} />
            <HourlyForecast weatherData = {weatherData} hourValue={10} />
            <HourlyForecast weatherData = {weatherData} hourValue={11} />
            <HourlyForecast weatherData = {weatherData} hourValue={12} />
            <HourlyForecast weatherData = {weatherData} hourValue={13} />
            <HourlyForecast weatherData = {weatherData} hourValue={14} />
            <HourlyForecast weatherData = {weatherData} hourValue={15} />
            <HourlyForecast weatherData = {weatherData} hourValue={16} />
            <HourlyForecast weatherData = {weatherData} hourValue={17} />
            <HourlyForecast weatherData = {weatherData} hourValue={18} />
            <HourlyForecast weatherData = {weatherData} hourValue={19} />
            <HourlyForecast weatherData = {weatherData} hourValue={20} />
            <HourlyForecast weatherData = {weatherData} hourValue={21} />
            <HourlyForecast weatherData = {weatherData} hourValue={22} />
            <HourlyForecast weatherData = {weatherData} hourValue={23} />
            <Navbar />
        </>
    )
}   

export default MoreWeather1