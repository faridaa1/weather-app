// Performing necessary imports
import axios from "axios";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MoreWeather from "./pages/MoreWeather";
import Locations from "./pages/Locations";
import Forecast from "./pages/Forecast";
import Settings from "./pages/Settings";
import SimpleWeatherMap from "./components/SimpleWeatherMap";
import WindSpeedMap from "./components/WindSpeedMap";
import { createContext, useState, useEffect } from "react";
import PrecepitationMap from "./components/PrecipitationMap";
import HumidityMap from "./components/HumidityMap";

// Creation of ThemeContext to prevent having to pass it down manually between components
export const ThemeContext = createContext(null);

export default function App() {
  // Stores weather data from API
  const [weatherData, setWeatherData] = useState();

  // Set default location to London if there is not other location
  let location = sessionStorage.getItem("location") || "51.509865,-0.118092";
  let [latitude, longitude] = location.split(",");

  // const baseURLKey = UNCZW366LC78U9FRJG55E2H6Q
  // const baseURLKey = "ZJRXVGPXBQK4DRZZSG5C4B2R6"
  const baseURLKey = "M6K6BNYV7CK7W7TQKSTX2RB89"


  // Set default coordinates to London if there is no location
  let baseURL = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${latitude},${longitude}?unitGroup=uk&key=${baseURLKey}&contentType=json&elements=%2Baqieur`
  const currentWeatherURL = "https://api.weatherapi.com/v1/current.json?key=5f021a62c670420fac0160738241902&aqi=no"
  const forecastURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

  // Retrieves weathaer information
  async function getWeather(loc) {
    location = loc;
    [latitude, longitude] = loc.split(",")
    try {
      const res = await axios.get(baseURL);
      setWeatherData(res.data);
      return true
    } catch (error) {
      return false
    }
  }

  // Updates weatherData when location changes
  useEffect(() => {
    getWeather(location);
  }, [location]);

  // Setting default local storage values if they do not already exist
  localStorage.setItem('temperature', localStorage.getItem('temperature') || 'Celcius')
  localStorage.setItem('windSpeed', localStorage.getItem('windSpeed') || 'km/h')
  localStorage.setItem('precipitation', localStorage.getItem('precipitation') || 'mm')
  localStorage.setItem('theme', localStorage.getItem("theme") || "lightTheme")



  // Sets default theme to light mode if it doesn't exist
  const [theme, setTheme] = useState(localStorage.getItem("theme"))

  // Controls toggling between system themes
  const toggleTheme = () => {
    const newTheme = theme === "lightTheme" ? "darkTheme" : "lightTheme"
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  };

  // Linking path to pages
  return (
    <>
      {/* Providing components with theme context so theme changes are applied to them */}
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <div id={theme}>
          <Routes>
            {/* <Route index element={<Home />} /> */}
            <Route path="/" element={<Home AQIData={weatherData} />} />
            <Route path="/simpleweathermap" element={<SimpleWeatherMap />} />
            <Route path="/windspeedmap" element={<WindSpeedMap />} />
            <Route path="/humiditymap" element={<HumidityMap />} />
            <Route path="/precipitationmap" element={<PrecepitationMap />} />
            <Route path="/moreWeather" element={<MoreWeather currentWeatherURL={currentWeatherURL} forecastURL={forecastURL}/>} />
            <Route path="/locations" element={<Locations currentWeatherURL={currentWeatherURL} forecastURL={forecastURL}/>} />
            <Route path="/forecast" element={<Forecast weatherData={weatherData} getWeather = {getWeather}/>}/>
            <Route path="/settings" element={<Settings toggleTheme={toggleTheme}/>} />
          </Routes>
        </div>
      </ThemeContext.Provider>
    </>
  );
}
 