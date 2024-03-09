import StatusBar from "./StatusBar"

function WindInfo({weatherData}) {
//max dangerous wind speed 58mph
  return (
    <>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Wind</p>
        <p className="info-box-value">{weatherData?.current?.wind_kph}km/h</p>
      </div>
      <StatusBar value={weatherData?.current?.wind_kph} maxValue={93} />
    </div>
    </>
  )

}

export default WindInfo