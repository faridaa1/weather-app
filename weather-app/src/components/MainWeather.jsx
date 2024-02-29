import '../index.css'

function MainWeather({weatherData}) {
  
  let date = new Date(weatherData?.location?.localtime)
  let options = { weekday: 'long', day: 'numeric',year: 'numeric' };
  console.log(date.toLocaleDateString("en-UK",options))

  return (
    <>
      <div className="main-weather">
        <div className="main-weather-location-date">
          <p className="main-weather-location">{weatherData?.location?.name}</p>
          <p className="main-weather-date">{date.toLocaleDateString("en-UK",options)}</p>
        </div>
        
        <p>{weatherData?.current?.temp_c}°</p>
        <p>{weatherData?.current?.condition?.text}</p>
        <p>Feels like {weatherData?.current?.feelslike_c}°</p>
          
      </div>
    </>
  )
}   

export default MainWeather