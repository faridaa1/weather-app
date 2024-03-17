import getIconPath from '../helpers/getIconPath'
import '../index.css'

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
          <img className='location-weather-icon' src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())} alt=""/>
          <div className='location-weather-info'>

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