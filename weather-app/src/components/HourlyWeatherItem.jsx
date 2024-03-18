// Importing relevant dependency
import getIconPath from '../helpers/getIconPath'

// Importing required components
import WeatherData from "./WeatherData"
import MoreWeatherModal from '../components/MoreWeatherModal'

// Function for the format of an hourly weather item
export default function HourlyWeatherItem({formattedTime, hourlyWeather, hour, temperatureUnit, openModalHour, closeModal, isMobileView}) {

    let windSpeedUnit = localStorage.getItem("windSpeed");
    let precipitationUnit = localStorage.getItem("precipitation");

    console.log(hourlyWeather)

    return (
        <span className={isMobileView ? 'more-weather-and-modal' : ''}>
            <div>
            <p className="more-hourly-weather-time">{formattedTime}</p> 
            <div className="more-hourly-weather-body">
                <div className="more-hourly-weather-condition">
                    <img src={getIconPath(String(hourlyWeather.condition.text).toLowerCase().trim())} alt="" /> 
                </div>
                <div className="more-hourly-weather-description">
                
                {/* Temperature value to fetch from weatherData depends on the metric the user chooses */}
                { temperatureUnit === "Celcius" ? (
                <p>
                <WeatherData
                messageBefore={""}
                alertToGet = {"temperatureAlert"} 
                comparator = {hourlyWeather.temp_c}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                </p>

                ) : (

                <p>
                <WeatherData
                messageBefore={""}
                alertToGet = {"temperatureAlert"} 
                comparator = {hourlyWeather.temp_f}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                </p>
                )}
                                                
                <div className="more-hourly-weather-text">
                    <p>{hourlyWeather.condition.text}</p>
                </div>
                </div>
            </div>
            </div>
        
            {isMobileView &&
            <div>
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
            </div>}

            {/* Shows modal for weather if it has been clicked on */}
            {openModalHour === hour && 
            <MoreWeatherModal 
            time = {formattedTime} 
            closeModal={closeModal} 
            hourlyWeather={hourlyWeather}
            />}
    </span>
    )
}