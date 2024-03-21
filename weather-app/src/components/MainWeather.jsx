// Performing relevant imports
import getIconPath from "../helpers/getIconPath";
import "../index.css";
import { Link } from "react-router-dom";
import SimpleHourlyWeather from "./SimpleHourlyWeather";
import getTemperature from "../helpers/getTemperature";
import Loading from "./Loading";

//component to display the main weather on the home page
export default function MainWeather({ weatherData }) {
  let date = new Date(weatherData?.location?.localtime); // Retrieving current day

  // Extracting weather information wehn it is available
  if (weatherData) {
    
    /* API data returns sunset in 12 hour format, so it is converted to 24-hour format to make it easier
       to identify the time */ 
    let sunsetTime = weatherData?.forecast?.forecastday[0]?.astro?.sunset
    let sunsetHours = parseInt(sunsetTime.slice(0, 2), 10); // Extract hours
    const sunsetMinutes = sunsetTime.slice(3, 5); // Extract minutes

    // If sunset is in the PM add 12 to hours
    if (sunsetHours >= 1 && sunsetHours <= 11) {
      sunsetHours += 12;
    }
    sunsetTime = sunsetHours+":"+sunsetMinutes

    function handleMainWeatherClick() {
      // Link to simpleweathermap with the latitude, longitude and weather data as props
      window.location.href = `/simpleweathermap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&tempc=${weatherData?.current?.temp_c}&tempf=${weatherData?.current?.temp_f}&conditionText=${weatherData?.current?.condition?.text}&locationName=${weatherData?.location?.name}`
    }

    // Defining main weather structure
    return (
      <>
        <div className="main-weather">
          <div className="main-weather-location-date">
            <p className="main-weather-location">{weatherData?.location?.name}</p>
            
            {/* display the date in the format: day of the week, day of the month, month */}
            <p className="main-weather-date">{`${date.toLocaleDateString(
              "en-UK",
              { weekday: "long" }
            )}, ${date.toLocaleDateString("en-UK", { day: "numeric", //long format for the day
            //long format for the month
            })}  ${date.toLocaleDateString("en-UK", { month: "long" })}`}</p> 
          </div>
          {/* Link to simpleweathermap with the latitude, longitude and weather data as props */}
          {/* <Link
            to={`/simpleweathermap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&tempc=${weatherData?.current?.temp_c}&tempf=${weatherData?.current?.temp_f}&conditionText=${weatherData?.current?.condition?.text}&locationName=${weatherData?.location?.name}`}
          > */}
          <div>
            <div className="main-weather-info-container">
            <img
                className="main-weather-icon"
                src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())}
                alt=""
                onClick={handleMainWeatherClick}
              />
              
              {/* Retrieving weather information */}
                <div className="main-weather-info"  onClick={handleMainWeatherClick}>
                  <p className="main-weather-temp">
                    {getTemperature(weatherData?.current?.temp_c, weatherData?.current.temp_f)}
                  </p>
                
                  <p className="main-weather-text">
                    {weatherData?.current?.condition?.text}
                  </p>
                
                  <p className="main-weather-feelslike"> Feels like {""} 
                    {getTemperature(weatherData?.current?.feelslike_c, weatherData?.current.feelslike_f)}
                  </p>

                  <p className="sunrise-text">
                    Sunrise:{" "}
                    {weatherData?.forecast?.forecastday[0]?.astro?.sunrise.slice(
                      0,
                      5
                    )}
                  </p>
                  <p className="sunset-text">
                    Sunset:{" "}
                    {sunsetTime}
                  </p>
                </div>
                
                {/* Display hourly weather conditions */}
                <SimpleHourlyWeather weatherData={ weatherData }/>
              </div>
            {/* </Link> */}
          </div>
        </div>
      </>
    ); 
  } else {
    return (
      // Return loading screen while data is being fetched
      <Loading/>
    )
  }
}