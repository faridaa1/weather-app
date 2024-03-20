import getIconPath from '../helpers/getIconPath'
import '../index.css'
import { Link } from 'react-router-dom';

//component to display the main weather of the location
function LocationMainWeather({weatherData}) {
  
  let date = new Date(weatherData?.location?.localtime)
  
  let temperatureUnit = localStorage.getItem("temperature");

  return (
    <>
      <div className='location-weather'>
        <div className='location-weather-location-date'>
          <p className='location-weather-location'>{weatherData?.location?.name}</p>
          <p className='location-weather-country'>{weatherData?.location?.country}</p>
        </div>
        <div className='location-weather-info-container'>
        {/* Link to simpleweathermap with the latitude, longitude and weather data as props */}
        <Link to={`/simpleweathermap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&tempc=${weatherData?.current?.temp_c}&tempf=${weatherData?.current?.temp_f}&conditionText=${weatherData?.current?.condition?.text}&locationName=${weatherData?.location?.name}`}>
          <img className='location-weather-icon' src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())} alt=""/>
        </Link>
          <div className='location-weather-info'>

            {/* if the temperature unit is set to Celcius, display the temperature in Celcius, else display it in Fahrenheit */}
            {temperatureUnit === "Celcius" ? (
            <p className='location-weather-temp'>{weatherData?.current?.temp_c}°</p>
            ) : (
            <p className='location-weather-temp'>{weatherData?.current?.temp_f}°</p> )}

            <p className='location-weather-text'>{weatherData?.current?.condition?.text}</p>

          </div>
        </div>
                          
      </div>
    </>
  )
}   

export default LocationMainWeather