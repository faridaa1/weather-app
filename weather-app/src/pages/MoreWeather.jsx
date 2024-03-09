import  { useEffect, useState } from 'react';
import axios from 'axios';
import MoreWeatherHeading from '../components/MoreWeatherHeading';
import HourlyWeather from '../components/HourlyWeather';
import '../index.css';
import { useSearchParams } from 'react-router-dom';

const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

function MoreWeather() {
    const [searchParams] = useSearchParams()
    const [location] = useState(searchParams.get("loc"));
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
        <div className = "moreWeather">
            <MoreWeatherHeading location={location}/>
            <HourlyWeather location={location}/>
        </div>
    )
}   

export default MoreWeather