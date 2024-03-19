// Importing necessary component
import WeatherData from "../components/WeatherData";

// Funcion that retrieves temperature
export default function getTemperature(celciusValue, farenheitvalue) {

    {/* Temperature value to fetch from weatherData depends on the metric the user chooses */}
    let temperatureUnit = localStorage.getItem("temperature");
    return (
                <WeatherData
                alertToGet = {"temperatureAlert"} 
                comparator = {temperatureUnit == "Celcius" ? celciusValue : farenheitvalue}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
            )
}