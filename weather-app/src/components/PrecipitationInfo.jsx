function PrecipitationInfo({weatherData}) {


  return (
    <>
    <div>
      <p>Humidity</p>
      <p>{weatherData?.current?.precip_mm}mm</p>
    </div>
    </>
  )

}

export default PrecipitationInfo