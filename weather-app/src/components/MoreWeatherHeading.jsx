// Importing dependencies
import { useEffect, useState } from 'react'
import axios from 'axios'
import getIconPath from '../helpers/getIconPath'

// Improting required components
import WeatherData from './WeatherData';
import HelpIcon from './HelpIcon';
import Loading from './Loading';

export default function MoreWeatherHeading({location, currentWeatherURL, isMobileView}) {
  // Takes in location as a prop to extract its contents
  // currentWeatherURL is the URL for the API call
  // isMobile view keeps track of whether component is in mobile view

  // Used to store result of API call
  const [weatherData, setWeatherData] = useState()

  /* Function calls api to retrieve current location 
     Sets default location to london if there is an error deriving the location */
  async function getWeather(location)  {
    try {
      const res = await axios.get(currentWeatherURL, {params: {q:location}})
      setWeatherData(res.data)
    } catch(error) {
      const res = await axios.get(currentWeatherURL, {params: {q:"London"}})
      setWeatherData(res.data)
    }
  }

  // Retrieves location when component first mounts
  useEffect(() => {
    getWeather(location);
  },[]) 
  
  // Retrieving temperature unit to ensure correct unit is displayed 
  let temperatureUnit = localStorage.getItem("temperature");

  // Displays more weather heading
  return (
    weatherData ?  (
      <div className = 'more-weather-heading'>
        <div className='more-weather-details'>
          <div>
            <img className = 'more-weather-icon' src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())} alt="" />
          </div>

          {/* Displays temperature unit based on value from local storage 
              Call to WeatherData class made as if the value is above/below
              a certain threshold the colour will change; necessary parameters
              passed */}
          <div>
            {temperatureUnit === "Celcius" ? (
              <p className='more-weather-temp'>
                <WeatherData
                messageBefore = {""}
                alertToGet = {"temperatureAlert"} 
                comparator = {weatherData?.current?.temp_c}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                </p>
            ) : 
            
            (
              <p className='more-weather-temp'>
                <WeatherData
                messageBefore = {""}
                alertToGet = {"temperatureAlert"} 
                comparator = {weatherData?.current?.temp_f}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
              </p>
            )}
            <p className='more-weather-condition'>{weatherData?.current?.condition?.text}</p>

            {/* Displays temperature unit based on value from local storage 
              Call to WeatherData class made as if the value is above/below
              a certain threshold the colour will change; necessary parameters
              passed */}
            {temperatureUnit === "Celcius" ? (
              
              <p className='more-weather-feels-like'>
                Feels like
              <WeatherData
              messageBefore = {" "}
              alertToGet = {"temperatureAlert"} 
              comparator = {weatherData?.current?.feelslike_c}
              comparedAgainst = {"temperature"}
              extraMessage = {"°"}
              />
              </p>

            ) : (

              <p className='more-weather-feels-like'>
                Feels like
              <WeatherData
              messageBefore = {" "}
              alertToGet = {"temperatureAlert"} 
              comparator = {weatherData?.current?.feelslike_f}
              comparedAgainst = {"temperature"}
              extraMessage = {"°"}
              />
              </p>
            )}
          </div>
        </div>

        {/* Displaying help button; message passed to indicate to user that clicking the boxes
            brings up extra weather details 
            No need to show help icon if the screen is not in mobile view since the buttons won't
            be clickable, so won't require a message indicating that they should be clicked */}
        {!isMobileView &&
        <div className='help-button'>
          <HelpIcon 
          messages={["Select the boxes below to display additional weather information"]}/>
        </div>}
      </div>
  ) :
    // Display loading screen while waiting for data fetch
    <Loading/>
  )
}   