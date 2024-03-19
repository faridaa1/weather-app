// Importing required dependencies/components
import getIconPath from '../helpers/getIconPath'
import WeatherData from './WeatherData';

export default function ForecastDetails({weatherData}) {

  // Retrieving relevant values from local storage 
  let temperatureUnit = localStorage.getItem("temperature");
  let windSpeedUnit = localStorage.getItem("windSpeed");
  let precipitationUnit = localStorage.getItem("precipitation");
  

  const forecastList = []

  if (weatherData){
    let forecastDay = weatherData.days.slice(0, 14);

    forecastDay.map((day) => {
      const options = { weekday: 'long', month: 'long', day: 'numeric' };
      const formattedDate = new Date(day.datetime).toLocaleDateString(undefined, options);

      const [weekday, ...rest] = formattedDate.split(', ');
      const numericalDate = rest.join(', ');
      
      forecastList.push(
      <div className = 'forecastItem' key={day.datetime}>
            <div className="forecastWeekday">
              {weekday}
              <div className='forecastNumericalDate'>
                {numericalDate}
              </div>
            </div>
            <div className="forecastSun">
              <img src="/src/assets/forecastIcons/sunrise.svg" alt="" />
              {day.sunrise.slice(0,5)}
            </div>
            <div id = "forecastSunrise" className="forecastSun">
              <img src="/src/assets/forecastIcons/sunset.svg" alt="" />
              {day.sunset.slice(0,5)}
            </div>
            <div className="forecastWindSpeed">
            <img src="../src/assets/forecastIcons/windspeed.svg" alt="Wind Speed" />
                {windSpeedUnit == "km/h" ? (
                  <p> 
                  <WeatherData
                  messageBefore={""}
                  alertToGet = {"windSpeedAlert"} 
                  comparator = {day.windspeed}
                  comparedAgainst = {"windSpeed"}
                  extraMessage = {" km/h"}
                  />
                      </p>

                ) : (

                  <p>
                  <WeatherData
                  messageBefore={""}
                  alertToGet = {"windSpeedAlert"} 
                  comparator = {(day.windspeed * 0.621371).toFixed(1)}
                  comparedAgainst = {"windSpeed"}
                  extraMessage = {" mph"}
                  />
                      </p>

                )}
            </div>
            <div className="forecastPrecipitation">
              <img src="../src/assets/forecastIcons/precipitation.svg" alt="Precipitation" />
                { precipitationUnit == "mm" ? (

                <p>
                <WeatherData
                messageBefore={""}
                alertToGet = {"precipitationAlert"} 
                comparator = {day.precip}
                comparedAgainst = {"precipitation"}
                extraMessage = {" mm"}
                />
                    </p>
                ) : (
                <p>
                <WeatherData
                messageBefore={""}
                alertToGet = {"precipitationAlert"} 
                comparator = {(day.precip/25.4).toFixed(1)}
                comparedAgainst = {"precipitation"}
                extraMessage = {" in"}
                />
                    </p>
                )}
            </div>
            <div className="forecastHumidity">
              <img src="../src/assets/forecastIcons/humidity.svg" alt="Humidity" />
              <p>
              <WeatherData
                messageBefore={""}
                alertToGet = {"humidityAlert"} 
                comparator = {day.humidity}
                comparedAgainst = {"humidity"}
                extraMessage = {"%"}
                />
                    </p>
            </div>
            <div className="forecast">
                <img className="forecastIcon" src={getIconPath(day.icon).toLowerCase().trim()} alt="" />
            </div>
            <div className="forecastTemperature">
                {temperatureUnit === "Celcius" ? (
                <div>
                  <p>
                <WeatherData
                  messageBefore={""}
                  alertToGet = {"temperatureAlert"} 
                  comparator = {day.temp}
                  comparedAgainst = {"temperature"}
                  extraMessage = {"°"}
                  />
                    </p>
                    <p className='forecastTemp'> H:
                    <WeatherData
                  messageBefore={" "}
                  alertToGet = {"temperatureAlert"} 
                  comparator = {day.tempmax}
                  comparedAgainst = {"temperature"}
                  extraMessage = {"°"}
                  />
                    </p>
                    <p className='forecastTemp'> L:
                    <WeatherData
                  messageBefore={" "}
                  alertToGet = {"temperatureAlert"} 
                  comparator = {day.tempmin}
                  comparedAgainst = {"temperature"}
                  extraMessage = {"°"}
                  />
                    </p>
                </div>
                ) : (
                <div>
                  <p>
                <WeatherData
                  messageBefore={""}
                  alertToGet = {"temperatureAlert"} 
                  comparator = {((day.temp * 1.8) + 32).toFixed(1)}
                  comparedAgainst = {"temperature"}
                  extraMessage = {"°"}
                  />
                    </p>
                    <p className='forecastTemp'> H:
                    <WeatherData
                  messageBefore={" "}
                  alertToGet = {"temperatureAlert"} 
                  comparator = {((day.tempmax * 1.8) + 32).toFixed(1)}
                  comparedAgainst = {"temperature"}
                  extraMessage = {"°"}
                  />
                    </p>
                    <p className='forecastTemp'> L:
                    <WeatherData
                  messageBefore={" "}
                  alertToGet = {"temperatureAlert"} 
                  comparator = {((day.tempmin * 1.8) + 32).toFixed(1)}
                  comparedAgainst = {"temperature"}
                  extraMessage = {"°"}
                  />
                    </p>
                </div>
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