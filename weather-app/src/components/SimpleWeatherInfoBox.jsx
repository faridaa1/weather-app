import WeatherData from "./WeatherData";
import getIconPath from "../helpers/getIconPath";


export default function SimpleWeatherInfoBox({weatherData}) {
  let temperatureUnit = localStorage.getItem("temperature");

  console.log(weatherData)

    return (
        <div className="info-box simpleWeatherInfoBox">
          <p className="simpleWeatherInfoBoxText">{weatherData.location.name}</p>
        <div className="simpleWeatherInfoBoxContainer">

          <div className="simpleWeatherInfoBoxWeather">
          {temperatureUnit == "Celcius" ? (
            <p className="simpleWeatherInfoBoxValue">
            <WeatherData
          messageBefore={""}
          alertToGet = {"temperatureAlert"} 
          comparator = {weatherData?.current?.temp_c}
          comparedAgainst = {"temperature"}
          extraMessage = {"°"}
          />
          </p>
          ) : (
            <p className="simpleWeatherInfoBoxValue">
              <WeatherData
          messageBefore={""}
          alertToGet = {"temperatureAlert"} 
          comparator = {weatherData?.current?.temp_f}
          comparedAgainst = {"temperature"}
          extraMessage = {"°"}/>
            </p>
          )}
          <p className="simpleWeatherInfoBoxCondition">
                {weatherData?.current?.condition?.text}
              </p>
              </div>
            <img
            className="main-weather-icon"
            src={getIconPath(weatherData?.current?.condition?.text.toLowerCase().trim())}
            alt=""
        />
        </div>
        </div>
    )
}