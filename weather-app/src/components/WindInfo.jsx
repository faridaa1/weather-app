function WindInfo({weatherData}) {

  return (
    <>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Wind</p>
        <p className="info-box-value">{weatherData?.current?.wind_kph}km/h</p>
      </div>
      <p className="info-status-bar">||</p>
    </div>
    </>
  )

}

export default WindInfo