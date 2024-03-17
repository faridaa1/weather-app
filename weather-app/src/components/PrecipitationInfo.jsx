import StatusBar from "./StatusBar";
import { Link } from "react-router-dom";
import WeatherData from "./WeatherData";

function PrecipitationInfo({ weatherData }) {
  let precipitationUnit = localStorage.getItem("Precipitation");

  return (
    <>
      <Link
        to={`/precipitationmap?latitude=${weatherData?.location?.lat}&longitude=${weatherData?.location?.lon}&weatherData=${encodeURIComponent(JSON.stringify(weatherData))}`}
      >
        <div className="info-box">
          <div className="info-box-text">
            <p className="info-box-title">Precipitation</p>
            {precipitationUnit == "mm" ? (
              <p className="info-box-value">
              <WeatherData
            messageBefore={""}
            alertToGet = {"precipitationAlert"} 
            comparator = {weatherData?.current?.precip_mm}
            comparedAgainst = {"precipitation"}
            extraMessage = {"mm"}
            />
            </p>
            ) : (
              <p className="info-box-value">
                <WeatherData
            messageBefore={""}
            alertToGet = {"precipitationAlert"} 
            comparator = {weatherData?.current?.precip_in}
            comparedAgainst = {"precipitation"}
            extraMessage = {"in"}/>
              </p>
            )}
          </div>
          <StatusBar
            value={
              precipitationUnit == "mm"
                ? weatherData?.current?.precip_mm
                : weatherData?.current?.precip_in
            }
            maxValue={precipitationUnit == "mm" ? 8 : 0.31}
          />
        </div>
      </Link>
    </>
  );
}

export default PrecipitationInfo;
