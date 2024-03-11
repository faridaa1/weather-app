import getIconPath from "../helpers/getIconPath";
import "../index.css";
import { Link } from "react-router-dom";

function MainWeather({ weatherData, AQIData }) {
  let date = new Date(weatherData?.location?.localtime);

  let temperatureUnit = localStorage.getItem("Temperature");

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
          to={`/simpleweathermap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}`}
        >
          <div className="main-weather-info-container">
            <img
              className="main-weather-icon"
              src={getIconPath(weatherData?.current?.condition?.text)}
              alt=""
            />
            <div className="main-weather-info">
              {temperatureUnit === "Celcius" ? (
                <p className="main-weather-temp">
                  {weatherData?.current?.temp_c}°
                </p>
              ) : (
                <p className="main-weather-temp">
                  {weatherData?.current?.temp_f}°
                </p>
              )}

              <p className="main-weather-text">
                {weatherData?.current?.condition?.text}
              </p>

              {temperatureUnit === "Celcius" ? (
                <p className="main-weather-feelslike">
                  Feels like {weatherData?.current?.feelslike_c}°
                </p>
              ) : (
                <p className="main-weather-feelslike">
                  Feels like {weatherData?.current?.feelslike_f}°
                </p>
              )}
              <p>
                Sunrise:{" "}
                {weatherData?.forecast?.forecastday[0]?.astro?.sunrise.slice(
                  0,
                  5
                )}
              </p>
              <p>
                Sunset:{" "}
                {weatherData?.forecast?.forecastday[0]?.astro?.sunset.slice(
                  0,
                  5
                )}
              </p>
              <p>UV: {weatherData?.current?.uv}</p>
              {AQIData && <p>AQI:{AQIData.currentConditions.aqieur}</p>}

              {temperatureUnit === "Celcius" ? (
                <div>
                  {AQIData && <p>H:{AQIData.days[0].tempmax}°</p>}
                  {AQIData && <p>L:{AQIData.days[0].tempmin}°</p>}
                </div>
              ) : (
                <div>
                  {AQIData && (
                    <p>L:{(AQIData.days[0].tempmin * 1.8 + 32).toFixed(1)}°</p>
                  )}
                  {AQIData && (
                    <p>L:{(AQIData.days[0].tempmin * 1.8 + 32).toFixed(1)}°</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}

export default MainWeather;
