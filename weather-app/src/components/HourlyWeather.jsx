import { useState, useEffect } from "react"
import axios from "axios"
import MoreWeatherModal from '../components/MoreWeatherModal';
import getIconPath from '../helpers/getIconPath'
import WeatherData from "./WeatherData";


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

    const [openModalHour, setOpenModalHour] = useState(false)

    const openModal = (hour) => {setOpenModalHour(hour)};

    const closeModalHour = () => {setOpenModalHour(false)}


    let temperatureUnit = localStorage.getItem("Temperature");
    

    const hourlyWeatherList = []



    if (weatherData){
      let hourlyWeather = weatherData.forecast.forecastday[0].hour 

      for (let hour = 0; hour < 24; hour++){
        let formattedTime = hour.toString().padStart(2,'0')+":00" // Adds leading 0 to time
        hourlyWeatherList.push(
        <div className = 'hourlyWeatherItem' key={hour}>
          <button className="openModal" onClick={() => {openModal(hour)}}>
            <p className="hourlyWeatherTime">{formattedTime}</p>
            <div className="hourlyWeatherBody">
              <div className="hourlyWeatherCondition">
                  <img src={getIconPath(String(hourlyWeather[hour].condition.text).toLowerCase().trim())} alt="" /> 
              </div>
              <div className="hourlyDescription">
                

                {
              temperatureUnit === "Celcius" ? (
                <p>
                <WeatherData
                messageBefore={""}
                alertToGet = {"temperatureAlert"} 
                comparator = {hourlyWeather[hour].temp_c}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                </p>

                ) : (

                  <p>
                <WeatherData
                messageBefore={""}
                alertToGet = {"temperatureAlert"} 
                comparator = {hourlyWeather[hour].temp_f}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                </p>
                ) }
                                                
                  <div className="hourlyWeatherText">
                      <p>{hourlyWeather[hour].condition.text}</p>
                  </div>
                </div>
            </div>
          </button>
          {openModalHour === hour && <MoreWeatherModal time = {formattedTime} location={location} closeModalHour={closeModalHour} openModalHour = {openModalHour} hourlyWeather={hourlyWeather[hour]}/>}
        </div>
        )
      }
      return (
        <div>
          <div className="hourlyWeather">
            {hourlyWeatherList}
          </div>
        </div>)

    }
    
  }

export default HourlyWeather