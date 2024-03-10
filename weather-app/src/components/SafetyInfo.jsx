function SafetyInfo({weatherData}) {

  return (
    <>
    <div id="safetyInfoBox" className="info-box">
      <p className="info-box-details">Safety info about {weatherData?.current?.condition?.text}</p>
    </div>
    </>
  )

}

export default SafetyInfo