// Importing required component
import ForecastDetails from '../components/ForecastDetails';
import Navbar from '../components/Navbar';

// Page for a 14-day forecast
export default function Forecast({ weatherData, getWeather }) {
    // weatherData passed as prop to ForecastDetails component to display the data

    // Setting structure of page
    return (
        <div className = "forecast-container">
            <h1 className='forecast-header'>Forecast</h1>
            <div>
                <ForecastDetails weatherData={ weatherData } getWeather={getWeather}/>
            </div>
            <Navbar/>
        </div>
    )
}   