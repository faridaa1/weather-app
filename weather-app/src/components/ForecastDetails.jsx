import { useState, useEffect } from "react"
import axios from "axios"

function ForecastDetails() {
    const location = "London"
    const [weatherData, setWeatherData] = useState()

    const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"
    
    async function getWeather(location)  {
      try {
        const res = await axios.get(baseURL, {params: {q:location, days:14, alert:'no'}})
        setWeatherData(res.data)
        console.log(res.data)
      }catch(error) {
        console.error(error)
      }
    }

    useEffect(() => {getWeather(location)},[location]) 

    
    let temperatureUnit = localStorage.getItem("Temperature");
    let windSpeedUnit = localStorage.getItem("Wind Speed");
    let precipitationUnit = localStorage.getItem("Precipitation");
    

    const forecastList = []

    if (weatherData){
      let forecastDay = weatherData.forecast.forecastday

      {forecastDay.map((day) => {
        console.log(day)
        forecastList.push(
        <div className = 'forecastItem' key={day.date}>
               <div className="windSpeed">
                    {windSpeedUnit == "km/h" ? (
                    <p>Wind Speed: {day.day.maxwind_kph} km/h</p>
                    ) : (
                        <p>Wind Speed: {day.day.maxwind_mph} mph</p>
                    )}
                </div>
                <div className="precipitation">
                    { precipitationUnit == "mm" ? (
                    <p>Precipitation: {day.day.totalprecip_mm} mm</p>
                    ) : (
                    <p>Precipitation: {day.day.totalprecip_in} in</p>
                    )}
                    <p>Humidity: {day.day.avghumidity}%</p>
                </div>
                <div className="forecast">
                    <img className="forecastIcon" src={day.day.condition.icon} alt="" />
                </div>
                <div className="temp">
                    {temperatureUnit === "Celcius" ? (
                    <p>{day.day.avgtemp_c}°</p>
                    ) : (
                    <p>{day.day.avgtemp_f}°</p>
                    )}
                </div>
        </div>
        );})}

      return (
        <div>
          <div className="forecastItems">
            {forecastList}
          </div>
        </div>)

    }
    
  }

export default ForecastDetails