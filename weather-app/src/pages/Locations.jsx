import { useEffect, useState } from 'react'
import axios from 'axios'
import LocationWeather from '../components/LocationWeather'
import PinButton from '../components/PinButton'
import LocationMainWeather from '../components/LocationMainWeather'
import { Link } from "react-router-dom"
// let nextLocationID = 0

function Locations() {
  const [currentWeather, setCurrentWeather] = useState(0)
  const [location, setLocation] = useState(localStorage.getItem('location') || 'London') //default location is 'London
  const [pinnedLocations, setPinnedLocations] = useState([])

  const baseURL = "https://api.weatherapi.com/v1/current.json?key=5f021a62c670420fac0160738241902&aqi=no"
  
  async function getWeather() {
    
    try {
      const res = await axios.get(baseURL, {params: {q:location, days:2, alert:'no'}})
      setCurrentWeather(res.data)
      console.log(res.data)
      console.log(`Accurate Location: ${res.data?.location?.name}`)
    }catch(error) {
      console.error(error)
      }
    }

  useEffect(() => {
    getWeather()
    getLocations()
  },[])

  //gets the pinned locations from local storage
  function getLocations(){
    if (localStorage.getItem('pinnedLocations') == null){
      console.log("no pinned locations")
      let locations = []
      localStorage.setItem("pinnedLocations", JSON.stringify(locations))
    } else{
      const storedLocations = JSON.parse(localStorage.getItem('pinnedLocations'))
      setPinnedLocations(storedLocations)
      console.log(pinnedLocations)
    }
  }

  //handles location pinning
  function handlePinLocation() {
    console.log(pinnedLocations)
    console.log(`${currentWeather?.location?.name}, ${currentWeather?.location?.country}`)
    if (!(doesLocationExist(`${currentWeather?.location?.name}, ${currentWeather?.location?.country}`))){
      //appends to the existing pinnedlocation array
      setPinnedLocations(pinnedLocations => [
        ...pinnedLocations,
        {
          id: pinnedLocations.length,
          name: `${currentWeather?.location?.name}, ${currentWeather?.location?.country}`,
        }
      ])
    }else{
      console.log("location already exists")
    }
  }

  //checks if given location is already pinnned
  function doesLocationExist(loc){
    for (let i = 0; i < pinnedLocations.length; i++) {
      if (loc===pinnedLocations[i].name){
        return true
      }
    }
    return false
  }

  //changes the location to the pinned location
  function changeLocation(location){
    console.log("changing location")
    setLocation(location)
    sessionStorage.setItem('location', location)
  }

  //removes the pinned location from the pinned locations array
  function removePinnedLocation(id){
    console.log("removing location")
    let newPinnedLocations = pinnedLocations.filter((item)=>item.id !== id)
    setPinnedLocations(newPinnedLocations)
  }

  //ensures that localStorage is updated with the latest update of pinned locations array
  useEffect(() => {
    if (pinnedLocations.length > 0) {
      localStorage.setItem("pinnedLocations", JSON.stringify(pinnedLocations));
    }
  }, [pinnedLocations]);

  return (
    <>
      <div className='location-page'>
        <div className='location-search'>
          <input className='location-searchbar' value={location} onChange={e => setLocation(e.target.value)}/>
          <button type='submit' className='location-search-button' onClick={getWeather}>
            <img  className="search-button-icon" src="../src/assets/buttonIcons/search-dark.svg" alt=""/>
          </button>
        </div>
        <LocationMainWeather weatherData={currentWeather} />
        {/* <p>{`${currentWeather?.location?.name}, ${currentWeather?.location?.country}`}</p>
        <p>{currentWeather?.current?.condition?.text}</p>
        <p>{currentWeather?.current?.temp_c}°</p>
        <img src={`https:${currentWeather?.current?.condition?.icon}`} alt="" /> */}
        <button onClick={handlePinLocation}>
          <PinButton iconPath="../src/assets/buttonIcons/pin-dark.svg" text="Pin Location"/>
        </button>
        <ul className='pinned-locations'>
          {pinnedLocations.map((item)=>(
              <li  className='pinned-locations-item' key={item.id}>
                <button className='remove-pin-button' onClick={()=>removePinnedLocation(item.id)}>
                  <img src="../src/assets/buttonIcons/remove-pin.svg" alt="" />
                </button>
                  <Link className='location-weather-box-container' to="/">
                    <LocationWeather onClick={()=>changeLocation(item.name)} location={item.name} />
                  </Link>
              </li>
            
            
          ))}
        </ul>
      </div>

    </>
  )
}   

export default Locations