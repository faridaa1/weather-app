import getIconPath from "../helpers/getIconPath"

function SimpleHourlyWeather({weatherData}) {

    const hourlyWeatherList = []
    let currentTime = new Date().getHours()

    for (let i=currentTime; i < 24; i++) {
      let date = new Date(weatherData?.forecast?.forecastday[0]?.hour[i]?.time)
      hourlyWeatherList.push(<li className="hourly-weather-item" key={`hour-${i}`}>
        <div className="hourly-weather-item-container">
          <img className="hourly-weather-item-icon" src={getIconPath(weatherData?.forecast?.forecastday[0]?.hour[0]?.condition?.text)} alt=""/>
          <div className="hourly-weather-item-text">
            {<p className="hourly-weather-item-hour">{`${date.getHours()}:00`}</p>}
            {<p className="hourly-weather-item-info">{weatherData?.forecast?.forecastday[0]?.hour[0]?.condition?.text}</p>}
          </div>
        </div>

               </li>)
    }

    return (

      <div className="hourly-weather-container">
        <ul className="hourly-weather-list">
          {hourlyWeatherList}
        </ul>
      </div>

    )
    
  }

export default SimpleHourlyWeather