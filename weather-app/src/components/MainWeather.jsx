function MainWeather({weatherData}) {
  
    return (
      <>
        <div className="main-weather">
          <div className="main-location-date">
            <p className="main-weather-location">{weatherData?.location?.name}</p>
            <p className="main-weather">{weatherData?.location?.localtime}</p>
          </div>
          
          <p>{weatherData?.current?.temp_c}°</p>
          <p>{weatherData?.current?.condition?.text}</p>
          <p>Feels like {weatherData?.current?.feelslike_c}°</p>
            
        </div>
      </>
    )
}   

export default MainWeather