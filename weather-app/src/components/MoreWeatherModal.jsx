// Importing helper functions
import getHumidity from '../helpers/getHumidity';
import getIconPath from '../helpers/getIconPath'
import getPrecipitation from '../helpers/getPrecipitation';
import getTemperature from '../helpers/getTemperature';
import getWindSpeed from '../helpers/getWindSpeed';

// Importing component
import WeatherData from './WeatherData';

// Provides structure for more weather modal, showing additional information such as humidity
export default function MoreWeatherModal({time, closeModal, hourlyWeather}) {
  
    // Values retreived to ensure correct metric is displayed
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
                    <p>Temperature: {" "}
                        {getTemperature(hourlyWeather.temp_c, hourlyWeather.temp_f)}
                    </p>
                    

                    <p> Wind Speed: {" "}
                        {getWindSpeed(hourlyWeather.wind_kph, hourlyWeather.wind_mph)} {" "}
                        {hourlyWeather.wind_dir}
                    </p>

                    <p> Precipitation: {" "}
                        {getPrecipitation(hourlyWeather.precip_mm, hourlyWeather.precip_in)}
                    </p>
                    
                    <p> Humidity: {" "}
                        {getHumidity(hourlyWeather.humidity)}
                    </p>
                </div>
            
            </div>
        </div>
      </div>
    )
}  