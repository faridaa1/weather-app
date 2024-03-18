import getIconPath from '../helpers/getIconPath'
import WeatherData from './WeatherData';

function MoreWeatherModal({time, closeModal, hourlyWeather}) {
  
    let temperatureUnit = localStorage.getItem("temperature");
    let windSpeedUnit = localStorage.getItem("windSpeed");
    let precipitationUnit = localStorage.getItem("precipitation");
    

    // Prevent button click from affecting clicking parent element (which would open the modal)
    const handleModalClick = (event) => {
        event.stopPropagation();
      };

    return (
      <div className='modalBackground' onClick={handleModalClick}>
        <div className='modalContainer'>
            <div className='modalHeader'>
                <div className='modalTime'>{time}</div>
                <div className = 'closeModal' onClick={closeModal}>X</div>
            </div>
            <div className='modalBody'>
                <img className = "weatherImage" src={getIconPath(hourlyWeather.condition.text.toLowerCase().trim())} alt="" />
                <div>
                    {temperatureUnit === "Celcius" ? (

                    <p>Temperature: 
                    <WeatherData
                    messageBefore={" "}
                    alertToGet = {"temperatureAlert"} 
                    comparator = {hourlyWeather.temp_c}
                    comparedAgainst = {"temperature"}
                    extraMessage = {"°"}
                    />
                    </p>

                    ) : (
                        <p> Temperature: 
                    <WeatherData
                    messageBefore={" "}
                    alertToGet = {"temperatureAlert"} 
                    comparator = {hourlyWeather.temp_f}
                    comparedAgainst = {"temperature"}
                    extraMessage = {"°"}
                    />
                    </p>
                    )}
                    
                    {windSpeedUnit == "km/h" ? (

                    <p> Wind Speed: 
                    <WeatherData
                    messageBefore={" "}
                    alertToGet = {"windSpeedAlert"} 
                    comparator = {hourlyWeather.wind_kph}
                    comparedAgainst = {"windSpeed"}
                    extraMessage = {"km/h "}
                    />
                    {hourlyWeather.wind_dir}
                    </p>


                    ) : (

                    <p> Wind Speed: 
                    <WeatherData
                    messageBefore={" "}
                    alertToGet = {"windSpeedAlert"} 
                    comparator = {hourlyWeather.wind_mph}
                    comparedAgainst = {"windSpeed"}
                    extraMessage = {"mph "}
                    />
                    {hourlyWeather.wind_dir}
                        </p>
                    )}

                    { precipitationUnit == "mm" ? (
                         <p> Precipitation: 
                         <WeatherData
                         messageBefore={" "}
                         alertToGet = {"precipitationAlert"} 
                         comparator = {hourlyWeather.precip_mm}
                         comparedAgainst = {"precipitation"}
                         extraMessage = {"mm"}
                         />
                             </p>
                    ) : (
                        <p> Precipitation: 
                         <WeatherData
                         messageBefore={" "}
                         alertToGet = {"precipitationAlert"} 
                         comparator = {hourlyWeather.precip_in}
                         comparedAgainst = {"precipitation"}
                         extraMessage = {"in"}
                         />
                             </p>
                    )}
                    
                    <p> Humidity:
                    <WeatherData
                  messageBefore={" "}
                  alertToGet = {"humidityAlert"} 
                  comparator = {hourlyWeather.humidity}
                  comparedAgainst = {"humidity"}
                  extraMessage = {"%"}
                  /></p>
                </div>
            
            </div>
        </div>
      </div>
    )
}   

export default MoreWeatherModal