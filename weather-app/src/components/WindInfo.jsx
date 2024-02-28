function WindInfo({weatherData}) {

  return (
    <>
    <div>
      <p>Wind</p>
      <p>{weatherData?.current?.wind_kph}km/h</p>
    </div>
    </>
  )

}

export default WindInfo