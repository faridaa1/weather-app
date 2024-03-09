import StatusBar from "./StatusBar"

function WindInfo({weatherData}) {
  let windSpeedUnit = localStorage.getItem("Wind Speed");

  return (
    <>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Wind</p>
        {windSpeedUnit == "km/h" ? (
        <p className="info-box-value">{weatherData?.current?.wind_kph}km/h</p>
        ) : (
        <p className="info-box-value">{weatherData?.current?.wind_mph}mph</p>
        )}
      </div>
      <StatusBar value={windSpeedUnit == "km/h" ? (weatherData?.current?.wind_kph) : (weatherData?.current?.wind_mph) } maxValue={windSpeedUnit == "km/h" ? (93) : (58)} />
    </div>
    </>
  )

}

export default WindInfo