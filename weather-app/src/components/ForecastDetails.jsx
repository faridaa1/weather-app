// Perfoming necessary imports
import Loading from '../components/Loading'
import { useState, useEffect } from 'react'
import ForecastDetailItem from './ForecastDetailItem'
import getWindSpeed from '../helpers/getWindSpeed'
import getHumidity from '../helpers/getHumidity'
import getPrecipitation from '../helpers/getPrecipitation'
import ErrorMessage from './ErrorMessage'

// Displays 14 day forecast
export default function ForecastDetails({weatherData, getWeather, isMobileView}) {

  // Stores current location and updates the call for the forecast data when its value changes, using useEffect
  let currentLocation = sessionStorage.getItem("location")

  let [weatherReturnValue, setWeatherReturnValue] = useState(null);

  useEffect(() => {
    const getWeatherReturnValue = async () => {
      setWeatherReturnValue(await getWeather(currentLocation.toString()))
    console.log("45678",currentLocation, weatherReturnValue)
  }  
    getWeatherReturnValue()
  }, [currentLocation])

  // Array created to store forecast details
  const forecastList = []

  /* Keeping track of whether forecast item has been clicked so that extra weather information can be provided upon click */
  const [clicked, setClicked] = useState(null)

  const handleClicked = (day) => {
    setClicked(clicked === day ? null : day)
  }

  // Display error message if data is unavailable
  if (weatherReturnValue === false) {
    return (
      <ErrorMessage message={"No data found"}/>
    )
  }
  // When the weather data is available, extract its data
  else if (weatherData) {
    // console.log(weatherReturnValue, currentLocation)

    // Stores forecast
    let forecastDay = weatherData.days;

    /* Extract the sunset, sunrise, wind speed, precipitation, humidity and temperature of each day
       These are values important for the construction worker to know in advance */
    forecastDay.map((day) => {
      
      // Displaying the date of the forecast, and setting the format of it
      const options = { weekday: 'long', month: 'long', day: 'numeric' };
      const formattedDate = new Date(day.datetime).toLocaleDateString(undefined, options);

      /* Separates weekday from the rest of the date (day and month)
         In relation to styling this allows the day to be on one line, and the
         day (numerical) and month to be on the next line. Emphasising the day might be important
         for construction workers to quickly identify which day of the week the forecast is for,
         while the day (numerical) and month act as supplementary information in case more detail is
         needed */
      const [weekday, ...rest] = formattedDate.split(', ');
      const numericalDate = rest.join(', ');
      
      /* Calling ForecastDetailItem for structure of forecast day container 
         In a mobile view, the users will be presented with a modal with the information that
         was stored in the desktop view (due to less space the modal option was chosen)
         It will therefore be a button if in mobile view, and a div otherwise. The component was
         made to have this condition without repeating data when the parent element type changed*/
      let forecastDetailItem = 
      <ForecastDetailItem
            weekday = {weekday}
            numericalDate = {numericalDate}
            sunrise = {day.sunrise.slice(0,5)} /* Only hours and minutes of time need to be shown */
            sunset = {day.sunset.slice(0,5)}
            windSpeed = {day.windspeed}
            precipitation = {day.precip}
            humidity = {day.humidity}
            weatherIcon  = {(day.icon).toLowerCase().trim()}
            temperature = {day.temp}
            maxTemperature = {day.tempmax}
            minTemperature = {day.tempmin}
            isMobile = {isMobileView}
            />

      /* Defining structure of each forecast item 
         If the screen is in mobile view, the forecast items will be presented as buttons. This is because some of the
         data e.g. sunset will be removed from the normal container, and added as an extra row, accessible via click.
         This ensures that the screen doesn't overwhelm the uses with information, whilst still providing them with
         the opportunity to retrieve key data */
      forecastList.push(
        !isMobileView ? (
          <div className = 'forecast-item-container' key={day.datetime}>
            {forecastDetailItem}
          </div>
        ) : (
          <button className = 'forecast-item-container' key={day.datetime} onClick={() => handleClicked(day.datetime)}>
            {forecastDetailItem}
      
            {/* If the button has been clicked, users will be presented with the information that was otherwise
            available on the desktop view */}
            {isMobileView && clicked === day.datetime && 
              <div className='forecast-modal'>
            {/* Displaying sunrise/sunset */}
            <div className="forecast-sun">
              <img src="/src/assets/forecastIcons/sunrise.svg" alt="" />
              {/* Only hours and minutes of time need to be shown */}
              {day.sunrise.slice(0,5)}
            </div>
            <div className="forecast-sun">
              <img src="/src/assets/forecastIcons/sunset.svg" alt="" />
              {day.sunset.slice(0,5)}
            </div>

            {/* Displaying wind speed value and icon */}
            <div className="forecast-wind-speed">
              <img src="../src/assets/forecastIcons/windspeed.svg" alt="Wind Speed" />
                <p> 
                  {getWindSpeed(day.windspeed, (day.windspeed * 0.621371).toFixed(1))}
                </p>
            </div>

            {/* Displaying precipitation value and icon */}
            <div className="forecast-precipitation">
              <img src="../src/assets/forecastIcons/precipitation.svg" alt="Precipitation" />
                <p>
                  {getPrecipitation(day.precip, (day.precip/25.4).toFixed(1))}
                </p>
            </div>

            {/* Displaying humidity value and icon */}
            <div className="forecast-humidity">
              <img src="../src/assets/forecastIcons/humidity.svg" alt="Humidity" />
              <p>
                {getHumidity(day.humidity)}
              </p>
            </div>
          </div>
          }
        </button>
      )
    ); 
    }
  );

  // Return structure of forecast items div
  return (
    <div>
      <div className="forecast-items">
        {forecastList}
      </div>
    </div>)

  } else {
    // Display loading screen while data is being fetched
    return (
      <Loading />
    )
  }
}