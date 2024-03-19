// Importing necessary component
import WeatherData from "../components/WeatherData";

// Funcion that retrieves precipitation
export default function getPrecipitation(mmValue, inValue) {

    {/* Precipitation value to fetch from weatherData depends on the metric the user chooses */}
    let precipitationUnit = localStorage.getItem("precipitation");
    return (
                <WeatherData
                alertToGet = {"precipitationAlert"} 
                comparator = {precipitationUnit == "mm" ? mmValue : inValue}
                comparedAgainst = {"precipitation"}
                extraMessage = {precipitationUnit == "mm" ? "mm" : "in"}
                />
            )
}