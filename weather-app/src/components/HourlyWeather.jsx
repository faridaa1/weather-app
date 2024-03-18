// Importing required dependencies
import { useState, useEffect } from "react"
import axios from "axios"

// Importing required components
import Loading from "./Loading"
import HourlyWeatherItem from "./HourlyWeatherItem"

// Used to display weather for the rest of the day
export default function HourlyWeather({location, forecastURL, isMobileView}) {
  // location passed as prop as a source of weather data
  // forecastURL used to fetch data from API
  // isMobile view keeps track of whether component is in mobile view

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

      {/* Adding leading 0 to time to make it easier to indicate that it is the morning */}
      let formattedTime = hour.toString().padStart(2,'0')+":00"
      // Creating div for hourly weather, using relevant values from API call (in weatherData)
      hourlyWeatherList.push(

      /* If the component is not being viewed in mobile view, it the hourly weather boxes will be clickable to
         display a modal
         If the component is being viewed in mobile view, the horuly weather boxes will not be clickable as the
         information from the weather modal will be added to the more weather mobile view screen to make it more
         compact. There is therefore no reason to click on the buttons */
      !isMobileView ? (
        // Passing of relevant props to HourlyWeatherItem prop to deal with the structure of the hourly weather container
      <button className = 'more-hourly-weather-item' key={hour} onClick={() => {openModal(hour)}}> 
          <HourlyWeatherItem 
          formattedTime={formattedTime} 
          hour={hour} 
          hourlyWeather= {hourlyWeather[hour]}
          openModalHour = {openModalHour}
          closeModal={closeModal}
          isMobileView={false}/>
        </button>
        ) : (

          <div className = 'more-hourly-weather-item' key={hour}> 
          <HourlyWeatherItem 
          formattedTime={formattedTime} 
          hour={hour} 
          hourlyWeather= {hourlyWeather[hour]}
          openModalHour={openModalHour}
          closeModal={closeModal}
          isMobileView={true}/>
        </div>
        )
      )
    }
    
    // Return div with all weather infomration
    return (
      <div>
        <div className="more-hourly-weather-container">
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