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
      <StatusBar value={weatherData?.current?.precip_mm} maxValue={8} />
    </div>
    </>
  )

}

export default PrecipitationInfo