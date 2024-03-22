// Performing necessary imports
import { useEffect, useState } from 'react'
import axios from 'axios'
import LocationWeather from '../components/LocationWeather'
import PinButton from '../components/PinButton'
import LocationMainWeather from '../components/LocationMainWeather'
import { Link } from "react-router-dom"
import Navbar from '../components/Navbar'
import HelpIcon from '../components/HelpIcon'
import ErrorMessage from '../components/ErrorMessage'

export default function Locations({currentWeatherURL, forecastURL}) {

  // Initialising variables
  const [currentWeather, setCurrentWeather] = useState(0)
  const [location, setLocation] = useState(sessionStorage.getItem('location') || 'London') //default location is London
  const [pinnedLocations, setPinnedLocations] = useState([])
  const [suggestions, setSuggestions] = useState([]);
  const [locationExists, setLocationExists] = useState(false) // Stores whether pinned location already exists, preventing repinning

  // Determine if location was found or not, so an appropriate message can be displayed to the user
  const [locationFound, setLocationFound] = useState(null)

  // const currentWeatherURL = "https://api.weatherapi.com/v1/current.json?key=5f021a62c670420fac0160738241902&aqi=no"

  // Debounces a function, delaying its execution until after `wait` milliseconds have passed since the last call
  //good for reducing the number of requests sent while a user is typing improving performance and reduces unnecessary load on the server
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };
  

  // Keeping track of res to determine if data was fetched or not; a null res means no location was found
  let res = null
  // Retrieves weather data of location searched by user
  async function getWeather() {
    try {
      res = await axios.get(currentWeatherURL, {params: {q: location, days: 2, alert: 'no'}})
      setCurrentWeather(res.data)
      return true
    } catch (error) {
      return false
    }
  }

  // Fetch suggestions for autocomplete
  async function fetchSuggestions(input) {
    if (!input) {
      setSuggestions([]);
      return;
    }
    try {
      const apiKey = '24afa6bf14cf70d24823d0d32b074c50';
      const url = `http://api.openweathermap.org/geo/1.0/direct?q=${input}&limit=5&appid=${apiKey}`;
      const response = await axios.get(url);
      setSuggestions(response.data);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  }

  // Debounce the fetchSuggestions function
  const debouncedFetchSuggestions = debounce(fetchSuggestions, 300);

  // Initializes weather data and pinned locations on component mount
  useEffect(() => {
    getWeather()
    getLocations()
  },[])

  // Gets the pinned locations from local storage
  function getLocations(){
    if (localStorage.getItem('pinnedLocations') === null) {
      let locations = []
      localStorage.setItem("pinnedLocations", JSON.stringify(locations))
    } else {
      const storedLocations = JSON.parse(localStorage.getItem('pinnedLocations'))
      setPinnedLocations(storedLocations)
    }
  }

  // Handles location pinning
  function handlePinLocation() {
    if (!(doesLocationExist(`${currentWeather?.location?.name}, ${currentWeather?.location?.country}`))){
      // Appends to the existing pinnedlocation array
      setPinnedLocations(pinnedLocations => [
        ...pinnedLocations, 
        {
          id: `${currentWeather?.location?.name}, ${currentWeather?.location?.country}`,
          name: `${currentWeather?.location?.name}, ${currentWeather?.location?.country}`,
          cord: `${currentWeather?.location?.lat}, ${currentWeather?.location?.lon}`,
        }
      ])
      setLocationExists(false)
    } else {
      setLocationExists(true)
    }
  }

  // Checks if given location is already pinnned
  function doesLocationExist(loc) {
    for (let i = 0; i < pinnedLocations.length; i++) {
      if (loc===pinnedLocations[i].name) {
        return true
      }
    }
    return false
  }

  //changes the location to the pinned location
  function changeLocation(location){
    setLocation(location)
    sessionStorage.setItem('location', location)
  }

  //removes the pinned location from the pinned locations array
  function removePinnedLocation(id){
    let newPinnedLocations = pinnedLocations.filter((item)=>item.id !== id)
    setPinnedLocations(newPinnedLocations)

    /* If after removing the location, there are no more locations left, reinitialsie the 
       pinnedLocations array to [] */
    if (newPinnedLocations.length === 0) {
      localStorage.setItem('pinnedLocations', "[]")
    }
  }

  //ensures that localStorage is updated with the latest update of pinned locations array
  useEffect(() => {
    if (pinnedLocations.length > 0) {
      localStorage.setItem("pinnedLocations", JSON.stringify(pinnedLocations));
    }
  }, [pinnedLocations]);

  // Updates location on user input, fetches suggestions with delay, and flags search initiation.
  function handleInputChange(e) {
    const input = e.target.value;
    setLocation(input);
    debouncedFetchSuggestions(input);
  }

  // Setting locationfound as the return of get weather; if false a location not found message will appear
  const handleSearch = async () => {
    let weather = await getWeather();
    if (weather === false) {
      setLocationFound(false)
    } else {
      setLocationFound(true)
    }
  }

  // Defining location page structure
  return (
    <>
      <div className ='location-page'>

        {/* Displays error message if location has not been found */}
        { locationFound === false &&
          <ErrorMessage message = {"Location not found"} handleCloseParent={() => setLocationFound(true)}/>
        }

        {/* Displays message informing user that they cannot repin a location */}
        { locationExists && 
          <ErrorMessage message = {"Location is already pinned"} handleCloseParent={() => setLocationExists(false)}/> 
        }

        <HelpIcon messages={[
        'Select the main weather for a simple weather map of global temperatures',
        'Click on the search bar after searching to display the search result'
        ]}
        />
        <div className='location-search'>
          {/* Providing users with messages on functionalities available */}
          
          <input className='location-searchbar' placeholder='Search for Location'   onChange={handleInputChange}/>
          <button type='submit' className='location-search-button' onClick={handleSearch}>
            <img  className="search-button-icon" src="../src/assets/buttonIcons/search-dark.svg" alt=""/>
          </button>
        </div>
        <div className='suggestion-container'>
        {suggestions.length > 0 && (
          <ul className="suggestions-list">
          {suggestions.map((suggestion, index) => (
            <li key={index} onClick={() => {
              setLocation(suggestion.name);
              setSuggestions([]);
            }}>
              {suggestion.name}, {suggestion.country}
            </li>
          ))}
        </ul>
          )}
        </div>
        <LocationMainWeather weatherData={currentWeather} />
        <button onClick={handlePinLocation}>
          <PinButton iconPath="../src/assets/buttonIcons/pin-dark.svg" text="Pin Location"/>
        </button>
        <ul className='pinned-locations'>
          {/* maps through the pinned locations array and displays the pinned locations */}
          {pinnedLocations.map((item)=>(
              <li  className='pinned-locations-item' key={item.id}>
                <button className='remove-pin-button' onClick={()=>removePinnedLocation(item.id)}>
                  <img src="../src/assets/buttonIcons/remove-pin.svg" alt="" />
                </button>
                  <Link onClick={()=>changeLocation(item.cord)} className='location-weather-box-container' to="/">
                    <LocationWeather location={item.name} forecastURL={forecastURL}/>
                  </Link>
              </li>
          ))}
        </ul>
        <Navbar/>
      </div>

    </>
  )
}   