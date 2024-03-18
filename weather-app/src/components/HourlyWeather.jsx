// Importing required dependencies
import { useState, useEffect } from "react"
import axios from "axios"
import getIconPath from '../helpers/getIconPath'

// Importing required components
import MoreWeatherModal from '../components/MoreWeatherModal'
import WeatherData from "./WeatherData"
import Loading from "./Loading"

// Used to display weather for the rest of the day
export default function HourlyWeather({location, forecastURL}) {
  // location passed as prop as a source of weather data
  // forecastURL used to fetch data from API

  // Created to store API weather data
  const [weatherData, setWeatherData] = useState()

  // API call made for location; default set to London otherwise
  async function getWeather(location)  {
    try {
      const res = await axios.get(forecastURL, {params: {q:location, days:1, alert:'no'}})
      setWeatherData(res.data) // Updating state
    } catch(error) {
      const res = await axios.get(forecastURL, {params: {q:"London", days:1, alert:'no'}})
      setWeatherData(res.data) // Updating state
    }
  }

  // Retrieves location when component first mounts
  useEffect(() => {
    getWeather(location)},
    []) 

  /* There will be a modal containing additional weather information, this keeps track of whether
     the modal has been opened (via clicking on the weather block) */
  const [openModalHour, setOpenModalHour] = useState(false)

  // Updating modal state on click; only one modal for one hour block can be opened at a time
  const openModal = (hour) => {
    setOpenModalHour(hour)
    console.log("yoo")
  }

  // Closing modal on button click
  const closeModal = () => {
    setOpenModalHour(false)
  }

  useEffect(() => {
    console.log("value", openModalHour);
  }, [openModalHour]); 
  
  // Retrieving temperature unit to ensure correct unit is displayed 
  let temperatureUnit = localStorage.getItem("temperature");
  
  // Storing all hourly weather blocks to display in array
  const hourlyWeatherList = []

  // Ensuring the below executes when the weather data is defined

  if (weatherData) {
    // Weather forecast for day stored 
    let hourlyWeather = weatherData.forecast.forecastday[0].hour 

    // Iterates through each weather hour forecast, setting the relevant weather data values
    for (let hour = 0; hour < 24; hour++) {

      // Creating div for hourly weather
      hourlyWeatherList.push(
      // Making entire box clickable
      <button className = 'hourlyWeatherItem' key={hour} onClick={() => {openModal(hour)}}>
          <p className="hourlyWeatherTime">{hour.toString().padStart(2,'0')+":00"}</p> {/* Adding leading 0 to time to make it easier to indicate that it is the morning */}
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
        {openModalHour === hour && 
        <MoreWeatherModal 
        time = {formattedTime} 
        closeModal={closeModal} 
        hourlyWeather={hourlyWeather[hour]}
        />}
      </button>
      
      )
    }
    
    return (
      <div>
        <div className="hourlyWeather">
          {hourlyWeatherList}
        </div>
      </div>)
  } else {
    // Display loading screen while waiting for data fetch
    return (
      <Loading />
    )
  }
  
}