import {  Routes, Route} from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import MoreWeather from './pages/MoreWeather'
import Locations from './pages/Locations'
import Forecast from './pages/Forecast'
import Settings from './pages/Settings'
import Navbar from './components/Navbar'
import WindSpeedMap from './components/WindSpeedMap'

function App() {

  return (
    <>
      <div>
          <Routes>
            {/* <Route index element={<Home />} /> */}
            <Route path="/" element={<Home />} />
            <Route path="/windspeedmap" element={<WindSpeedMap />} />
            <Route path="/moreWeather" element={<MoreWeather />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
      </div>
      <Navbar />
    </>
  )
}

export default App
