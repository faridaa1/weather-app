// import { useEffect } from "react"
// import axios from "axios"

function SimpleHourlyWeather({weatherData}) {
    // const [weatherData, setWeatherData] = useState()

    // const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"


    // async function getWeather(location)  {
    //   try {
    //     const res = await axios.get(baseURL, {params: {q:location, days:1, alert:'no'}})
    //     setWeatherData(res.data)
    //     console.log(res.data)
    //   }catch(error) {
    //     console.error(error)
    //   }
    // }

    // useEffect(() => {
    //   console.log('hourly weather')
    //   console.log(weatherData)
    // },[weatherData]) 

    const hourlyWeatherList = []

    for (let i=0; i < 24; i++) {
      hourlyWeatherList.push(<li key={`hour-${i}`}>
        {weatherData?.forecast?.forecastday[0]?.hour[i]?.time}
        <br />
        {weatherData?.forecast?.forecastday[0]?.hour[0]?.condition?.text}
        </li>)
    }

    return (
      <>
        <div>
          Hourly Weather
          {hourlyWeatherList}
        </div>
      </>
    )
    
  }

export default SimpleHourlyWeather