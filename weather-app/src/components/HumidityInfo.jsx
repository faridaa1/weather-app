import StatusBar from "./StatusBar"
import WeatherData from "./WeatherData"

function HumidityInfo({weatherData}) {
//max status at 100%
  return (
    <>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Humidity</p>
        <p className='info-box-value'>
            <WeatherData
          messageBefore={""}
          alertToGet = {"humidityAlert"} 
          comparator = {weatherData?.current?.humidity}
          comparedAgainst = {"humidity"}
          extraMessage = {"%"}
          />
            </p>
      </div>
      
      <StatusBar value={weatherData?.current?.humidity} maxValue={100} />
    </div>
    </>
  )

}

export default HumidityInfo