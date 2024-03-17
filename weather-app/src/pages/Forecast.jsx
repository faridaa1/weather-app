// Importing required component
import ForecastDetails from '../components/ForecastDetails';

// Page for a 14-day forecast
export default function Forecast({ weatherData }) {
    // weatherData passed as prop to ForecastDetails component to display the data

    // Displays contents
    return (
        <div className = "forecast-container">
            <h1 className='forecast-header'>Forecast</h1>
            <div>
                <ForecastDetails weatherData={ weatherData }/>
            </div>
        </div>
    )
}   