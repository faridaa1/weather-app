import getIconPath from '../helpers/getIconPath'

function ForecastDetails({weatherData}) {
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
                  <img className="forecastIcon" src={getIconPath(day.icon).toLowerCase().trim()} alt="" />
              </div>
              <div className="forecastTemperature">
                  {temperatureUnit === "Celcius" ? (
                  <div>
                  <p>{day.temp}°</p>
                  <p className='forecastTemp'>H: {day.tempmax}°</p>
                  <p className='forecastTemp'>L: {day.tempmin}°</p>
                  </div>
                  ) : (
                  <div>
                  <p>{((day.temp * 1.8) + 32).toFixed(1)}°</p>
                  <p className='forecastTemp'>H: {((day.temp * 1.8) + 32).toFixed(1)}°</p>
                  <p className='forecastTemp'>L: {((day.temp * 1.8) + 32).toFixed(1)}°</p>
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

export default ForecastDetails;