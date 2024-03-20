// Perfoming necessary imports
import Loading from '../components/Loading'
import { useState, useEffect } from 'react'
import ForecastDetailItem from './ForecastDetailItem'
import getWindSpeed from '../helpers/getWindSpeed'
import getHumidity from '../helpers/getHumidity'
import getPrecipitation from '../helpers/getPrecipitation'

// Displays 14 day forecast
export default function ForecastDetails({weatherData, getWeather}) {

  // Stores current location and updates the call for the forecast data when its value changes, using useEffect
  let currentLocation = sessionStorage.getItem("location")

  useEffect(() => {
    getWeather(currentLocation)
  }, [currentLocation])

  /* Variable used to keep track of whether the screen meets the dimesnions of our mobile view
     If so, we can include the modal information on the current page so each hourly weather item is
     on one line */
  const [isMobileView, setIsMobileView] = useState(false);

  // Function updates isMobileView state based on window width
  const updateIsMobileView = () => {
      setIsMobileView(window.innerWidth <= 768);
  };

  // Update isMobileView state when component mounts, and the window resizes
  useEffect(() => {
      updateIsMobileView();

      // Resize listens for when window is resized
      window.addEventListener("resize", updateIsMobileView);
      // return () => {
      // window.removeEventListener("resize", updateIsMobileView);
      // };
  }, []);

  // Array created to store forecast details
  const forecastList = []

  // Keeping track of whether forecast item has been clicked
  const [clicked, setClicked] = useState(null)

  const handleClicked = (day) => {
    setClicked(clicked === day ? null : day)
  }

  // When the weather data is available, extract its data
  if (weatherData) {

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

      // Defining structure of each forecast item
      forecastList.push(
        !isMobileView ? (
          <div className = 'forecast-item-container' key={day.datetime}>
            {forecastDetailItem}
          </div>
        ) : (
          <button className = 'forecast-item-container' key={day.datetime} onClick={() => handleClicked(day.datetime)}>
            {forecastDetailItem}
      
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
  </div>}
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