// Performing necessary imports
import getTemperature from "../helpers/getTemperature";
import Loading from "./Loading";

//component for the uv and air quality modal
export default function UVModal({weatherData, aqiData, open, onClose}) {
  if (!open) return null

  // The airQuality API may not have the data, so the value is replaced with a 'not found message' if the data doesn't exist
  let airQuality = "Data not found"
  if (aqiData !== null) {
    airQuality =  aqiData?.currentConditions?.aqieur
  }

  console.log(weatherData)
  // Start fetching data when it is available
  if (weatherData) {
    return (
      //modal coloses when clicked outside of the modal
        <div onClick={onClose} className="uv-modal-overlay">
          {/* this stops the modal from closing when clicked inside the modal */}
          <div onClick={(e) => {e.stopPropagation()}} className="uv-modal-container"> 

            <p onClick={onClose} className="closeButton">X</p>
            <div className="uv-modal-text-container">
              <div className="modal-uv-air-info"> 

              
              <div className="modal-text-container">
                  <p className="modal-text-title">UV Radiation:</p>
                  <p className="modal-text-value">{weatherData?.current?.uv}</p>
                </div>
                <div className="modal-text-container">
                  <p className="modal-text-title">Air Quality:</p>
                  <p className="modal-text-value">{airQuality}</p>
                </div>
              </div>

              {/* Retrieving data */}
                <div className="modal-temp-info">
                <div className="modal-text-container">
                  <p className="modal-text-title">Highest Temperature: </p>
                  <p className="modal-text-value">
                    {getTemperature(weatherData?.forecast?.forecastday[0].day.maxtemp_c, weatherData?.forecast.forecastday[0].day.maxtemp_f)}
                  </p>
                </div>
                <div className="modal-text-container">
                  <p className="modal-text-title">Lowest Temperature: </p>
                  <p className="modal-text-value">
                    {getTemperature(weatherData?.forecast?.forecastday[0].day.mintemp_c, weatherData?.forecast.forecastday[0].day.mintemp_f)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
  } else {
    // Display loading screen while waiting for data
    return (
      <Loading/>
    )
  }
} 