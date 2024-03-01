import getIconPath from '../helpers/getIconPath'
import '../index.css'

function MainWeather({weatherData}) {
  
  let date = new Date(weatherData?.location?.localtime)

  return (
    <>
      <div className='main-weather'>
        <div className='main-weather-location-date'>
          <p className='main-weather-location'>{weatherData?.location?.name}</p>
          <p className='main-weather-date'>{`${date.toLocaleDateString('en-UK',{weekday: 'long'})}, ${date.toLocaleDateString('en-UK',{day: 'numeric'})}  ${date.toLocaleDateString('en-UK',{month: 'long'})}`}</p>
        </div>
        <div className='main-weather-info-container'>
        <img className='main-weather-icon' src={getIconPath(weatherData?.current?.condition?.text)} alt=""/>
        <div className='main-weather-info'>
          <p className='main-weather-temp'>{weatherData?.current?.temp_c}°</p>
          <p className='main-weather-text'>{weatherData?.current?.condition?.text}</p>
          <p className='main-weather-feelslike'>Feels like {weatherData?.current?.feelslike_c}°</p>
        </div>
        </div>
        
                  
      </div>
    </>
  )
}   

export default MainWeather