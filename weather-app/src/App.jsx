import { BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import MoreWeather1 from './pages/MoreWeather1'
import Locations from './pages/Locations'
import Forecast from './pages/Forecast'
import Settings from './pages/Settings'

function App() {

  return (
    <>
      <div>
        <BrowserRouter>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/moreWeather1" element={<MoreWeather1 />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
