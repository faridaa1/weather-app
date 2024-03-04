function SimpleHourlyWeather({weatherData}) {

    const hourlyWeatherList = []

    for (let i=0; i < 24; i++) {
      hourlyWeatherList.push(<li key={`hour-${i}`}>
        {weatherData?.forecast?.forecastday[0]?.hour[i]?.time}
        <br />
        {weatherData?.forecast?.forecastday[0]?.hour[0]?.condition?.text}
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