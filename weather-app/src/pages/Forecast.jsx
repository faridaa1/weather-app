// Importing required component
import ForecastDetails from '../components/ForecastDetails';
import Navbar from '../components/Navbar';

// Page for a 14-day forecast
export default function Forecast({ weatherData }) {
    // weatherData passed as prop to ForecastDetails component to display the data

    // Displays contents
    return (
      //tjos is the forecast page
        <div className = "forecast-container">
            <h1 className='forecast-header'>Forecast</h1>
            <div>
                <ForecastDetails weatherData={ weatherData }/>
            </div>
            <Navbar/>
        </div>
    )
}   