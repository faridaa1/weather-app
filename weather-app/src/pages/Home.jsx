import { useEffect, useState } from 'react';
import MainWeather from '../components/MainWeather'
import Navbar from '../components/Navbar'
import SimpleHourlyWeather from '../components/SimpleHourlyWeather';

function Home() {

    const [loc, setloc] = useState('Essex')
    const [isGettingLoc, setIsGettingLoc] = useState(false)

    function onLocationSucess (position) {
      console.log(position)
      setloc(`${position.coords.latitude}, ${position.coords.longitude}`)
      console.log(loc)
      setIsGettingLoc(false)
    }
    
    function noLocationError (error) {
      setloc(`London`)
      console.log(loc)
      console.log(error)
      setIsGettingLoc(false)       
    }

    useEffect(() => {
      setIsGettingLoc(true)
      navigator.geolocation.getCurrentPosition(onLocationSucess, noLocationError);
    },[])
    
    useEffect(() => {
      if (loc) {
        console.log("Location updated:", loc);
      }
    }, [loc]);

    return (
      <>
          <h1>Homepage</h1>
            <br />
            {isGettingLoc ? <p>Loading...</p> : <MainWeather location={ loc } />}
            <br />
            <SimpleHourlyWeather location={ loc }/>
            <br />
            <Navbar />
        </>
    )
}   

export default Home