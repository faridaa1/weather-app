// Perfroming necessary imports
import getIconPath from "../helpers/getIconPath";
import getTemperature from "../helpers/getTemperature";

// Display simple weather information box
export default function SimpleWeatherInfoBox({tempc, tempf, conditionText, locationName}) {

  // Defining structure of information box
  return (
      <div className="info-box simple-weather-info-box">
        <p className="simple-weather-info-box-text">{locationName}</p>
      <div className="simple-weather-info-box-container">

        <div className="simple-weather-info-box-weather">
          <p className="simple-weather-info-box-value">
            {getTemperature(tempc, tempf)}
          </p>
          
        <p className="simple-weather-info-box-condition">
              {conditionText}
            </p>
            </div>
          <img
          className="main-weather-icon"
          src={getIconPath(conditionText.toLowerCase().trim())}
          alt=""
      />
      </div>
    </div>
  )
}