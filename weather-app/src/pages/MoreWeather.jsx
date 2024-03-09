import  { useState } from 'react';
import MoreWeatherHeading from '../components/MoreWeatherHeading';
import HourlyWeather from '../components/HourlyWeather';
import '../index.css';
import { useSearchParams } from 'react-router-dom';


function MoreWeather() {
    const [searchParams] = useSearchParams()
    const [location] = useState(searchParams.get("loc"));

    return (
        <div className = "moreWeather">
            <MoreWeatherHeading location={location}/>
            <HourlyWeather location={location}/>
        </div>
    )
}   

export default MoreWeather