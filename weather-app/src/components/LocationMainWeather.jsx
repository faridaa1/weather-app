// Performing relevant imports
import getIconPath from '../helpers/getIconPath'
import getTemperature from '../helpers/getTemperature';
import '../index.css'
import { Link } from 'react-router-dom';
import Loading from './Loading';

//component to display the main weather of the location
export default function LocationMainWeather({weatherData}) {
  
  // Display data once available
  if (weatherData) {
    // Defines the structure of the location main weather, how the data extracted from weatherData is used
    return (
      <>
        <div className='location-weather'>
          <div className='location-weather-location-date'>
            <p className='location-weather-location'>{weatherData?.location?.name}</p>
            <p className='location-weather-country'>{weatherData?.location?.country}</p>
          </div>
          {/* Link to simpleweathermap with the latitude, longitude and weather data as props */}
          <Link to={`/simpleweathermap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&tempc=${weatherData?.current?.temp_c}&tempf=${weatherData?.current?.temp_f}&conditionText=${weatherData?.current?.condition?.text}&locationName=${weatherData?.location?.name}`}>
            <div className='location-weather-info-container'>
            <img className='location-weather-icon' src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())} alt=""/>
            <div className='location-weather-info'>

              {/* Retrieving data */}
              <p className='location-weather-temp'>
                {getTemperature(weatherData?.current?.temp_c, weatherData?.current?.temp_f)}
              </p>
              <p className='location-weather-text'>
                {weatherData?.current?.condition?.text}
              </p>
            </div>
          </div>
          </Link>
        </div>
      </>
    )
  } else {
    // Display loading screen while waiting for data
    return (
      <Loading/>
    )
  }
}   