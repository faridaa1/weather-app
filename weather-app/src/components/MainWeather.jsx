import getIconPath from "../helpers/getIconPath";
import "../index.css";
import { Link } from "react-router-dom";
import WeatherData from "./WeatherData";
import SimpleHourlyWeather from "./SimpleHourlyWeather";

//component to display the main weather on the home page
function MainWeather({ weatherData }) {
  let date = new Date(weatherData?.location?.localtime);

  //get the temperature unit from local storage
  let temperatureUnit = localStorage.getItem("temperature");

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
        <Link
          to={`/simpleweathermap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&tempc=${weatherData?.current?.temp_c}&tempf=${weatherData?.current?.temp_f}&conditionText=${weatherData?.current?.condition?.text}&locationName=${weatherData?.location?.name}`}
        >
          <div className="main-weather-info-container">
          <img
              className="main-weather-icon"
              src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())}
              alt=""
            />
            
            {/* if the temperature unit is set to Celcius, display the temperature in Celcius, else display it in Fahrenheit */}
              <div className="main-weather-info">
              {temperatureUnit === "Celcius" ? (
                //pass temperature value to WeatherData component
                <p className="main-weather-temp">
                   <WeatherData
                         messageBefore={""}
                         alertToGet = {"temperatureAlert"} 
                         comparator = {weatherData?.current?.temp_c}
                         comparedAgainst = {"temperature"}
                         extraMessage = {"°"}
                         />
                </p>
              ) : (
                <p className="main-weather-temp">
                  <WeatherData
                         messageBefore={""}
                         alertToGet = {"temperatureAlert"} 
                         comparator = {weatherData?.current?.temp_f}
                         comparedAgainst = {"temperature"}
                         extraMessage = {"°"}
                         />
                </p>
              )}
              
              {/* pass the weather condition to WeatherData component */}
              <p className="main-weather-text">
                {weatherData?.current?.condition?.text}
              </p>
              
              {temperatureUnit === "Celcius" ? (
                <p className="main-weather-feelslike"> Feels like 
                  <WeatherData
                         messageBefore={" "}
                         alertToGet = {"temperatureAlert"} 
                         comparator = {weatherData?.current?.feelslike_c}
                         comparedAgainst = {"temperature"}
                         extraMessage = {"°"}
                         />
                </p>
              ) : (
                <p className="main-weather-feelslike">
                  Feels like <WeatherData
                         messageBefore={" "}
                         alertToGet = {"temperatureAlert"} 
                         comparator = {weatherData?.current?.feelslike_f}
                         comparedAgainst = {"temperature"}
                         extraMessage = {"°"}
                         />
                </p>
              )}
                <p className="sunrise-text">
                  Sunrise:{" "}
                  {weatherData?.forecast?.forecastday[0]?.astro?.sunrise.slice(
                    0,
                    5
                  )}
                </p>
                <p className="sunset-text">
                  Sunset:{" "}
                  {weatherData?.forecast?.forecastday[0]?.astro?.sunset.slice(
                    0,
                    5
                  )}
                </p>
            
              </div>
              

              
              
              
             
            {/* </div> */}
            <SimpleHourlyWeather weatherData={ weatherData }/>
          </div>
        </Link>
        
      </div>
    </>
  );
}

export default MainWeather;
