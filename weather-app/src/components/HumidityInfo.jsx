function HumidityInfo({weatherData}) {

  return (
    <>
    <div>
      <p>Humidity</p>
      <p>{weatherData?.current?.humidity}%</p>
    </div>
    </>
  )

}

export default HumidityInfo