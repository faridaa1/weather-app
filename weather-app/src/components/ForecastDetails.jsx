import { useState, useEffect, useContext } from "react"
import axios from "axios"
import getIconPath from '../helpers/getIconPath'

function ForecastDetails() {
    const [weatherData, setWeatherData] = useState()
    const location = sessionStorage.getItem('location')
    const [latitude, longitude] = location.split(',');
    // const baseURL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/london?unitGroup=us&key=UNCZW366LC78U9FRJG55E2H6Q&contentType=json'

    const baseURL = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${latitude},${longitude}?unitGroup=uk&key=UNCZW366LC78U9FRJG55E2H6Q&contentType=json`;

    async function getWeather(location)  {
      try {
        const res = await axios.get(baseURL)
        setWeatherData(res.data)
        console.log(res.data)
      }catch(error) {
        console.error(error)
      }
    }

    useEffect(() => {getWeather(location)},[location]) 

    
    let temperatureUnit = localStorage.getItem("Temperature");
    let windSpeedUnit = localStorage.getItem("Wind Speed");
    let precipitationUnit = localStorage.getItem("Precipitation");
    

    const forecastList = []

    if (weatherData){
      let forecastDay = weatherData.days.slice(0, 14);

      forecastDay.map((day) => {
        const options = { weekday: 'long' };
        const formattedDate = new Date(day.datetime).toLocaleDateString(undefined, options);
        
        forecastList.push(
        <div className = 'forecastItem' key={day.datetime}>
              <div className="forecastWeekday">
                {formattedDate}
              </div>
              <div className="forecastSun">
                <img src="/src/assets/sunrise.svg" alt="" />
                {day.sunrise.slice(0,5)}
              </div>
              <div id = "forecastSunrise" className="forecastSun">
                <img src="/src/assets/sunset.svg" alt="" />
                {day.sunset.slice(0,5)}
              </div>
              <div className="forecastWindSpeed">
              <img src="../src/assets/forecastIcons/windspeed.svg" alt="Wind Speed" />
                  {windSpeedUnit == "km/h" ? (
                  <p>{day.windspeed} km/h</p>
                  ) : (
                      <p>{(day.windspeed * 0.621371).toFixed(1)} mph</p>
                  )}
              </div>
              <div className="forecastPrecipitation">
                <img src="../src/assets/forecastIcons/precipitation.svg" alt="Precipitation" />
                  { precipitationUnit == "mm" ? (
                  <p>{day.precip} mm</p>
                  ) : (
                  <p>{(day.precip/25.4).toFixed(1)} in</p>
                  )}
              </div>
              <div className="forecastHumidity">
                <img src="../src/assets/forecastIcons/humidity.svg" alt="Humidity" />
                <p>{day.humidity}%</p>
              </div>
              <div className="forecast">
                  <img className="forecastIcon" src={getIconPath(day.icon)} alt="" />
              </div>
              <div className="forecastTemperature">
                  {temperatureUnit === "Celcius" ? (
                  <p>{day.temp}°</p>
                  ) : (
                  <p>{((day.temp * 1.8) + 32).toFixed(1)}°</p>
                  )}
              </div>
        </div>
        );});

      return (
        <div>
          <div className="forecastItems">
            {forecastList}
          </div>
        </div>)

    }
    
  }

export default ForecastDetails;