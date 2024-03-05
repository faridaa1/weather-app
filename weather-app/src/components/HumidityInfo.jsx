function HumidityInfo({weatherData}) {

  return (
    <>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Humidity</p>
        <p className="info-box-value">{weatherData?.current?.humidity}%</p>
      </div>
        <p className="info-status-bar">||</p>
    </div>
    </>
  )

}

export default HumidityInfo