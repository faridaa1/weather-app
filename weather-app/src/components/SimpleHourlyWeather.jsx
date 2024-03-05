function SimpleHourlyWeather({weatherData}) {

    const hourlyWeatherList = []

    for (let i=0; i < 24; i++) {
      let date = new Date(weatherData?.forecast?.forecastday[0]?.hour[i]?.time)
      hourlyWeatherList.push(<li key={`hour-${i}`}>
        {`${date.getHours()}:00`}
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