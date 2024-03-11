import {Routes, Route} from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import MoreWeather from './pages/MoreWeather'
import Locations from './pages/Locations'
import Forecast from './pages/Forecast'
import Settings from './pages/Settings'
import Navbar from './components/Navbar'
import WindSpeedMap from './components/WindSpeedMap'
import { createContext, useState, useEffect } from 'react'
import PrecepitaionMap from './components/PrecipitaionMap'

export const ThemeContext = createContext(null);

function App() {

  const [theme, setTheme] = useState("lightTheme")

  const toggleTheme = () => {
    setTheme((currentTheme) => (
      currentTheme === "lightTheme" ? "darkTheme" : "lightTheme"))
  };

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      setTheme(storedTheme);
    }
  }, []);

  return (
    <>
      <ThemeContext.Provider value = {{theme, toggleTheme}}>
        <div id = {theme}>
            <Routes>
              {/* <Route index element={<Home />} /> */}
              <Route path="/" element={<Home />} />
              <Route path="/windspeedmap" element={<WindSpeedMap />} />
              <Route path="/precipitaionmap" element={<PrecepitaionMap />}/>
              <Route path="/moreWeather" element={<MoreWeather />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/forecast" element={<Forecast />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
        </div>
      <Navbar />
      </ThemeContext.Provider>
    </>
  )
}

export default App
