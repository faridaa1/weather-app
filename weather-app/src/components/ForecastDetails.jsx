// Perfoming necessary imports
import getIconPath from '../helpers/getIconPath'
import getWindSpeed from '../helpers/getWindSpeed'
import getTemperature from '../helpers/getTemperature'
import getPrecipitation from '../helpers/getPrecipitation'
import getHumidity from '../helpers/getHumidity'
import Loading from '../components/Loading'

import { useState, useEffect } from 'react'

// Displays 14 day forecast
export default function ForecastDetails({weatherData}) {

  // Created to store API weather data
  // const [weatherData, setWeatherData] = useState()

  // // API call made for location; default set to London otherwise
  // async function getWeather(location)  {
  //   try {
  //     const res = await axios.get(forecastURL, {params: {q:location, days:1, alert:'no'}})
  //     setWeatherData(res.data) // Updating state
  //   } catch(error) {
  //     const res = await axios.get(forecastURL, {params: {q:"London", days:1, alert:'no'}})
  //     setWeatherData(res.data) // Updating state
  //   }
  // }

  // // Retrieves location when component first mounts
  // useEffect(() => {
  //   getWeather(location)},
  //   []) 

  console.log("woo",weatherData)
  // Array created to store forecast details
  const forecastList = []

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
      
      // Defining structure of each forecast item
      forecastList.push(
        <div className = 'forecast-item' key={day.datetime}>

          {/* Displaying the weekday of the forecast day */}
          <div className="forecast-weekday">
            {weekday}
            <div className='forecast-numerical-date'>
              {numericalDate}
            </div>
          </div>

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

          {/* Displaying forecast icon */}
          <div className="forecast">
              <img className="forecast-icon" src={getIconPath(day.icon).toLowerCase().trim()} alt="" />
          </div>

          {/* Displaying daily temperature, as well as high and low temperature for construction workers to have a better
              predicition of what the weather is like, allowing them to plan accordingly */}
          <div className="forecast-temperature">
              <div>
                <p>
                  {getTemperature(day.temp, ((day.temp * 1.8) + 32).toFixed(1))}
                </p>
                  <p className='forecast-temp'> H:
                    {getTemperature(day.tempmax, ((day.tempmax * 1.8) + 32).toFixed(1))}
                  </p>
                  <p className='forecast-temp'> L:
                    {getTemperature(day.tempmin, ((day.tempmin * 1.8) + 32).toFixed(1))}
                  </p>
              </div>
          </div>
        </div>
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