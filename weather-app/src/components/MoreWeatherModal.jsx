import { useEffect, useState } from 'react'
import axios from 'axios'
import '../index.css';

function MoreWeatherModal({time, closeModalHour, hourlyWeather}) {
  
    let temperatureUnit = sessionStorage.getItem("Temperature");
    let windSpeedUnit = sessionStorage.getItem("Wind Speed");
    let precipitationUnit = sessionStorage.getItem("Precipitation");
    

    return (
      <div className='modalBackground'>
        <div className='modalContainer'>
            <div className='modalHeader'>
                <div className='modalTime'>{time}</div>
                <button className = 'closeModal' onClick={() => closeModalHour(false)}>X</button>
            </div>
            <div className='modalBody'>
                <img className = "weatherImage" src={hourlyWeather.condition.icon} alt="" />
                <div>
                    {temperatureUnit === "Celcius" ? (
                    <p>Temperature: {hourlyWeather.temp_c}°</p> 
                    ) : (
                    <p>Temperature: {hourlyWeather.temp_f}°</p> 
                    )}

                    {windSpeedUnit == "km/h" ? (
                    <p>Wind Speed: {hourlyWeather.wind_kph} km/h</p>
                    ) : (
                        <p>Wind Speed: {hourlyWeather.wind_mph} mph</p>
                    )}

                    { precipitationUnit == "mm" ? (
                    <p>Precipitation: {hourlyWeather.precip_mm} mm</p>
                    ) : (
                    <p>Precipitation: {hourlyWeather.precip_in} in</p>
                    )}
                    <p>Humidity: {hourlyWeather.humidity}%</p>
                </div>
            </div>
        </div>
      </div>
    )
}   

export default MoreWeatherModal