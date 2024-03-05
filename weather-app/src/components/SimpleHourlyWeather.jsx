import getIconPath from "../helpers/getIconPath"

function SimpleHourlyWeather({weatherData}) {

    const hourlyWeatherList = []

    for (let i=0; i < 24; i++) {
      let date = new Date(weatherData?.forecast?.forecastday[0]?.hour[i]?.time)
      hourlyWeatherList.push(<li className="hourly-weather-item" key={`hour-${i}`}>
        <img  src={getIconPath(weatherData?.forecast?.forecastday[0]?.hour[0]?.condition?.text)} alt=""/>
        <div>
          {<p className="hourly-weather-item-hour">{`${date.getHours()}:00`}</p>}
          {<p className="hourly-weather-item-info">{weatherData?.forecast?.forecastday[0]?.hour[0]?.condition?.text}</p>}
        </div>
               </li>)
    }

    return (
      <>
        <ul className="hourly-weather-list">
          {hourlyWeatherList}
        </ul>
      </>
    )
    
  }

export default SimpleHourlyWeather