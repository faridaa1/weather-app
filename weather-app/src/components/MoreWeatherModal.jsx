import '../index.css';
import getIconPath from '../helpers/getIconPath'

function MoreWeatherModal({time, closeModalHour, hourlyWeather}) {
  
    let temperatureUnit = localStorage.getItem("Temperature");
    let windSpeedUnit = localStorage.getItem("Wind Speed");
    let precipitationUnit = localStorage.getItem("Precipitation");
    

    return (
      <div className='modalBackground'>
        <div className='modalContainer'>
            <div className='modalHeader'>
                <div className='modalTime'>{time}</div>
                <button className = 'closeModal' onClick={() => closeModalHour(false)}>X</button>
            </div>
            <div className='modalBody'>
                <img className = "weatherImage" src={getIconPath(hourlyWeather.condition.text.toLowerCase().trim())} alt="" />
                <div>
                    {temperatureUnit === "Celcius" ? (
                    <p>Temperature: {hourlyWeather.temp_c}°</p> 
                    ) : (
                    <p>Temperature: {hourlyWeather.temp_f}°</p> 
                    )}
                    
                    {windSpeedUnit == "km/h" ? (
                    <p>Wind Speed: {hourlyWeather.wind_kph} km/h ({hourlyWeather.wind_dir})</p>
                    ) : (
                        <p>Wind Speed: {hourlyWeather.wind_mph} mph ({hourlyWeather.wind_dir})</p>
                    )}

                    { precipitationUnit == "mm" ? (
                    <p>Precipitation: {hourlyWeather.precip_mm} mm</p>
                    ) : (
                    <p>Precipitation: {hourlyWeather.precip_in} in</p>
                    )}
                    <p>Humidity: {hourlyWeather.humidity}%</p>
                </div>
            
            </div>
        </div>
      </div>
    )
}   

export default MoreWeatherModal