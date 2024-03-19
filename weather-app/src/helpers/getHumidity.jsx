// Importing necessary component
import WeatherData from "../components/WeatherData";

// Funcion that retrieves humidity
export default function getHumidity(humidityValue) {

    {/* Humidity value to fetch from weatherData depends on the metric the user chooses */}
    return (
                <WeatherData
                alertToGet = {"humidityAlert"} 
                comparator = {humidityValue}
                comparedAgainst = {"humidity"}
                extraMessage = {"%"}/>
                )
}