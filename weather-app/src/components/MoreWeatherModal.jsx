import { useEffect, useState } from 'react'
import axios from 'axios'
import '../index.css';

function MoreWeatherModal({time, closeModalHour, hourlyWeather}) {
  
    return (
      <div className='modalBackground'>
        <div className='modalContainer'>
            <div className='modalHeader'>
                <div className='time'>{time}</div>
                <button onClick={() => closeModalHour(false)}>X</button>
            </div>
            <div className='modalBody'>
                <img className = "weatherImage" src={hourlyWeather.condition.icon} alt="" />
                <div>
                    <p>Temperature: {hourlyWeather.temp_c}° km/h</p>
                    <p>Wind Speed: {hourlyWeather.wind_kph} km/h</p>
                    <p>Precipiation: {hourlyWeather.precip_mm} mm</p>
                    <p>Humidity: {hourlyWeather.humidity}%</p>
                </div>
            </div>
        </div>
      </div>
    )
}   

export default MoreWeatherModal