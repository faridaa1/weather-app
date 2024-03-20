// Performing required imports
import React from "react"
import { Link } from "react-router-dom"
import { useEffect, useState } from 'react'
import axios from 'axios'
import getIconPath from '../helpers/getIconPath'
import getTemperature from '../helpers/getTemperature'
import HelpIcon from './HelpIcon'
import Loading from './Loading'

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
  
  /* Help messages inform users of functionality
     When in mobile view, users can select the boxes, hence the potential addition of an extra message */
  let helpMessage = ["Click the heading for a Simple Weather Map with temperature information"]
  if (isMobileView) {
    helpMessage.push(
      "Select the boxes below to display additional weather information"
    )
  }
 
  // Displays more weather heading
  return (
    weatherData ?  (

      // Making page a link to the simple weather information map (which shows temperatures) so users can compare temperature easily
      
        <div className = 'more-weather-heading'>
          <Link
          to={`/simpleweathermap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&tempc=${weatherData?.current?.temp_c}&tempf=${weatherData?.current?.temp_f}&conditionText=${weatherData?.current?.condition?.text}&locationName=${weatherData?.location?.name}`}
        >
          
          <div className='more-weather-details'>
            <div>
              <img className = 'more-weather-icon' src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())} alt="" />
            </div>

            {/* Retreive data */}
            <div>
                <p className='more-weather-temp'>
                  {getTemperature(weatherData?.current?.temp_c, weatherData?.current?.temp_f)}
                </p>

              <p className='more-weather-condition'>{weatherData?.current?.condition?.text}</p>

              <p className='more-weather-feels-like'>
                Feels like {""}
                {getTemperature(weatherData?.current?.feelslike_c, weatherData?.current?.feelslike_f)}
              </p>
            </div>
          </div>
      </Link>
          {/* Indicating to user that button can be clicked */}
          <HelpIcon messages={
            helpMessage
            }/>
        </div>
  ) :
    // Display loading screen while waiting for data fetch
    <Loading/>
  )
}   