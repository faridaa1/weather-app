// Importing helper functions
import getIconPath from '../helpers/getIconPath'
import getTemperature from '../helpers/getTemperature';
import getPrecipitation from '../helpers/getPrecipitation';
import getHumidity from '../helpers/getHumidity';
import getWindSpeed from '../helpers/getWindSpeed';

// Importing required components
import MoreWeatherModal from '../components/MoreWeatherModal'

// Function for the format of an hourly weather item
export default function HourlyWeatherItem({formattedTime, hourlyWeather, hour, openModalHour, closeModal, isMobileView}) {
    // The props passed are so they are accessible from the parent component
    
    // Retrieving values from localstorage to ensure correct unit/metric is displayed 
    let windSpeedUnit = localStorage.getItem("windSpeed");
    let precipitationUnit = localStorage.getItem("precipitation");
    let temperatureUnit = localStorage.getItem("temperature");

    return (
        // Span used to not affect other structure
        /* If the screen is being viewed in mobile view, a class is added to the span to style the structure of the
           additional modal contents within the container */
        <span className={isMobileView ? 'more-weather-and-modal' : ''}> 
            <div>
            <p className="more-hourly-weather-time">{formattedTime}</p> 
            <div className="more-hourly-weather-body">
                <div className="more-hourly-weather-condition">
                    <img src={getIconPath(String(hourlyWeather.condition.text).toLowerCase().trim())} alt="" /> 
                </div>
                <div className="more-hourly-weather-description">
                
                {/* Retrieving data */}
                <p>
                    {getTemperature(hourlyWeather.temp_c, hourlyWeather.temp_f)}
                </p>

                <div className="more-hourly-weather-text">
                    <p>{hourlyWeather.condition.text}</p>
                </div>
                </div>
            </div>
            </div>
        
            {isMobileView &&
            <div className='modal-data'> 
                {/* Retrieving data */}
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
            </div>}

            {/* Shows modal for weather if it has been clicked on (no modal with mobile view)*/}
            {!isMobileView && openModalHour === hour && 
            <MoreWeatherModal 
            time = {formattedTime} 
            closeModal={closeModal} 
            hourlyWeather={hourlyWeather}
            />}
    </span>
    )
}