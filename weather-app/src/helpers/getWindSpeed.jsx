// Importing necessary component
import WeatherData from "../components/WeatherData";

// Funcion that retrieves wind speed
export default function getWindSpeed(kphValue, mphValue) {

    {/* Wind speed value to fetch from weatherData depends on the metric the user chooses */}
    let windSpeedUnit = localStorage.getItem("windSpeed");
    return (
            <WeatherData
            alertToGet = {"windSpeedAlert"} 
            comparator = {windSpeedUnit === "km/h" ? kphValue : mphValue}
            comparedAgainst = {"windSpeed"}
            extraMessage = {windSpeedUnit === "km/h" ? "km/h" : "mph"}
            />
        )
}