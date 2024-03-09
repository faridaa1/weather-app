import StatusBar from "./StatusBar"

function PrecipitationInfo({weatherData}) {
  let precipitationUnit = localStorage.getItem("Precipitation");

  return (
    <>
    <div className="info-box">
      <div className="info-box-text">
        <p className="info-box-title">Precipitation</p>
        {precipitationUnit == "mm" ? (
        <p className="info-box-value">{weatherData?.current?.precip_mm}mm</p>
        ) : (
        <p className="info-box-value">{weatherData?.current?.precip_in}in</p>
        )}
      </div>
      <StatusBar value={precipitationUnit == "mm" ? (weatherData?.current?.precip_mm) : (weatherData?.current?.precip_in)} maxValue={precipitationUnit == "mm" ? (8) : (0.31)} />
    </div>
    </>
  )

}

export default PrecipitationInfo