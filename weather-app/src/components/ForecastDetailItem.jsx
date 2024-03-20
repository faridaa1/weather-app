// Performing necessary imports
import getHumidity from "../helpers/getHumidity"
import getPrecipitation from "../helpers/getPrecipitation"
import getTemperature from "../helpers/getTemperature"
import getWindSpeed from "../helpers/getWindSpeed"
import getIconPath from '../helpers/getIconPath'

// Used to define structure for forecast day item
export default function ForecastDetailItem({weekday, numericalDate, sunrise, sunset, windSpeed, precipitation, humidity, weatherIcon, temperature, maxTemperature, minTemperature, isMobile}) {
    // The props are needed to provide the relevant values for the forecast item
    return (
        <div className="forecast-item">
          {/* Displaying the weekday of the forecast day */}
          <div className="forecast-weekday">
            {weekday}
            <div className='forecast-numerical-date'>
              {numericalDate}
            </div>
          </div>
          
          {/* The following details will not be shown when not in mobile mode as there is too much information in one place
              which may otherwise overwhelm the user */}
          {!isMobile &&
          <>
            {/* Displaying sunrise/sunset */}
            <div className="forecast-sun">
                <img src="/src/assets/forecastIcons/sunrise.svg" alt="" />
                {/* Only hours and minutes of time need to be shown */}
                {sunrise}
            </div>
            <div className="forecast-sun">
                <img src="/src/assets/forecastIcons/sunset.svg" alt="" />
                {sunset}
            </div>

            {/* Displaying wind speed value and icon */}
            <div className="forecast-wind-speed">
                <img src="../src/assets/forecastIcons/windspeed.svg" alt="Wind Speed" />
                <p> 
                    {getWindSpeed(windSpeed, (windSpeed * 0.621371).toFixed(1))}
                </p>
            </div>

            {/* Displaying precipitation value and icon */}
            <div className="forecast-precipitation">
                <img src="../src/assets/forecastIcons/precipitation.svg" alt="Precipitation" />
                <p>
                    {getPrecipitation(precipitation, (precipitation/25.4).toFixed(1))}
                </p>
            </div>

            {/* Displaying humidity value and icon */}
            <div className="forecast-humidity">
                <img src="../src/assets/forecastIcons/humidity.svg" alt="Humidity" />
                <p>
                {getHumidity(humidity)}
                </p>
            </div>
          </>}

          {/* Displaying forecast icon */}
          <div className="forecast">
            <img className="forecast-icon" src={getIconPath(weatherIcon)} alt="" />
          </div>

          {/* Displaying daily temperature, as well as high and low temperature for construction workers to have a better
              predicition of what the weather is like, allowing them to plan accordingly */}
          <div className="forecast-temperature">
              <div>
                <p className="main-forecast-temp">
                    {getTemperature(temperature, ((temperature * 1.8) + 32).toFixed(1))}
                </p>
                <p className='forecast-temp'> H: {""}
                    {getTemperature(maxTemperature, ((maxTemperature * 1.8) + 32).toFixed(1))}
                </p>
                <p className='forecast-temp'> L: {""}
                    {getTemperature(minTemperature, ((minTemperature * 1.8) + 32).toFixed(1))}
                </p>
              </div>
          </div>
        </div> 
        )
}