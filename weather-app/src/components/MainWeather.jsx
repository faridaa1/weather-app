import getIconPath from "../helpers/getIconPath";
import "../index.css";
import { Link } from "react-router-dom";
import WeatherData from "./WeatherData";
import SimpleHourlyWeather from "./SimpleHourlyWeather";

function MainWeather({ weatherData }) {
  let date = new Date(weatherData?.location?.localtime);

  let temperatureUnit = localStorage.getItem("temperature");

  return (
    <>
      <div className="main-weather">
        <div className="main-weather-location-date">
          <p className="main-weather-location">{weatherData?.location?.name}</p>
          <p className="main-weather-date">{`${date.toLocaleDateString(
            "en-UK",
            { weekday: "long" }
          )}, ${date.toLocaleDateString("en-UK", {
            day: "numeric",
          })}  ${date.toLocaleDateString("en-UK", { month: "long" })}`}</p>
        </div>
        <Link
          to={`/simpleweathermap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&tempc=${weatherData?.current?.temp_c}&tempf=${weatherData?.current?.temp_f}&conditionText=${weatherData?.current?.condition?.text}&locationName=${weatherData?.location?.name}`}
        >
          <div className="main-weather-info-container">
          <img
              className="main-weather-icon"
              src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())}
              alt=""
            />
            
            {/* <div className="main-weather-temp-text"> */}
              <div className="main-weather-info">
              {temperatureUnit === "Celcius" ? (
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
