import axios from "axios";
import { Routes, Route } from "react-router-dom";
import "./App.css";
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

export const ThemeContext = createContext(null);

function App() {
  const [weatherData, setWeatherData] = useState();

  // Set default coordinates to London if there is no location
  // Change to be inside the async function
  let location = "51.509865,-0.118092";
  if (sessionStorage.getItem('location') !== null) {
    location = sessionStorage.getItem('location')
  }
  const [latitude, longitude] = location.split(",");

  const baseURL = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${latitude},${longitude}?unitGroup=uk&key=UNCZW366LC78U9FRJG55E2H6Q&contentType=json&elements=%2Baqieur`;
  const currentWeatherURL = "https://api.weatherapi.com/v1/current.json?key=5f021a62c670420fac0160738241902&aqi=no"
  const forecastURL = "https://api.weatherapi.com/v1/forecast.json?key=5f021a62c670420fac0160738241902&aqi=no"

    async function getWeather(location) {
    try {
      const res = await axios.get(baseURL);
      setWeatherData(res.data);
    } catch (error) {
      const baseURL = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${51.509865},${-0.118092}?unitGroup=uk&key=UNCZW366LC78U9FRJG55E2H6Q&contentType=json&elements=%2Baqieur`;
      const res = await axios.get(baseURL);
      setWeatherData(res.data);
    }
  }

  useEffect(() => {
    getWeather(location);
    console.log("----",location, sessionStorage.getItem("location"))
  }, [location]);

  let a = sessionStorage.getItem("location")
  useEffect(() => {
    getWeather(location);
    console.log("----",location, sessionStorage.getItem("location"))
  }, [a]);

  const [theme, setTheme] = useState("lightTheme");

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "lightTheme" ? "darkTheme" : "lightTheme"
    );
  };

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      toggleTheme(storedTheme);
    }
  }, []);

  return (
    <>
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
            <Route path="/locations" element={<Locations />} />
            <Route
              path="/forecast"
              element={<Forecast weatherData={weatherData} />}
            />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>

      </ThemeContext.Provider>
    </>
  );
}

export default App;
