function PrecipitationInfo({weatherData}) {


  return (
    <>
    <div>
      <p>Precipitation</p>
      <p>{weatherData?.current?.precip_mm}mm</p>
    </div>
    </>
  )

}

export default PrecipitationInfo