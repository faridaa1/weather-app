import { useState, useEffect } from "react"
import axios from "axios"

function HourlyWeather({location}) {
    const [weatherData, setWeatherData] = useState()

    const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"


    async function getWeather(location)  {
      try {
        const res = await axios.get(baseURL, {params: {q:location, days:1, alert:'no'}})
        setWeatherData(res.data)
        console.log(res.data)
      }catch(error) {
        console.error(error)
      }
    }

    useEffect(() => {getWeather(location)},[location]) 

    const hourlyWeatherList = []

    if (weatherData){
      let hourlyWeather = weatherData.forecast.forecastday[0].hour // Storing forecast array
      for (let hour = 0; hour < 24; hour++){
        let formattedHour = hour.toString().padStart(2,'0') // Adds leading 0 to time
        hourlyWeatherList.push(
        <div key={hour}>
            <p>{formattedHour}:00</p>
            <p>{hourlyWeather[hour].temp_c}°</p>
            <p>{hourlyWeather[hour].condition.text}</p>
            <br/>
        </div>
        )
      }
      return (hourlyWeatherList)

    }
    
  }

export default HourlyWeather