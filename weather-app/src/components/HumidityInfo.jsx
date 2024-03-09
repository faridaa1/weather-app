import StatusBar from "./StatusBar"

function HumidityInfo({weatherData}) {
//max status at 100%
  return (
    <>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Humidity</p>
        <p className="info-box-value">{weatherData?.current?.humidity}%</p>
      </div>
      
      <StatusBar value={weatherData?.current?.humidity} maxValue={100} />
    </div>
    </>
  )

}

export default HumidityInfo