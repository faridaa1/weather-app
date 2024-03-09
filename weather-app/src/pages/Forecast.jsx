import { useEffect, useState } from 'react';
import axios from 'axios';

function Forecast() {

    const [loc, setLoc] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [weatherData, setWeatherData] = useState(null)

    const baseURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"
  
    async function getWeather(location)  {
      try {
        const res = await axios.get(baseURL, {params: {q:location, days:14, alert:'no'}})
        setWeatherData(res.data)
        console.log(res.data)
      }catch(error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }

    function onLocationSucess (position) {
      console.log(position)
      const { latitude, longitude } = position.coords;
      setLoc(`${latitude}, ${longitude}`);
    }
    
    function noLocationError (error) {
      console.log(error)
      setLoc('Manchester')       
    }

    function getLocation() {
      navigator.geolocation.getCurrentPosition(onLocationSucess,noLocationError)
    }

    useEffect(() => {
      getLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[])
    
    useEffect(() => {
      if (loc) {
        console.log("Location updated:", loc);
        getWeather(loc)
      }
    }, [loc]);


    return (
        <>
            <h1>Forecast</h1>
        </>
    )
}   

export default Forecast;