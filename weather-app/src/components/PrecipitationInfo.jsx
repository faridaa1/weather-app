function PrecipitationInfo({weatherData}) {


  return (
    <>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Precipitation</p>
        <p className="info-box-value">{weatherData?.current?.precip_mm}mm</p>
      </div>
      <p className="info-status-bar">||</p>
    </div>
    </>
  )

}

export default PrecipitationInfo