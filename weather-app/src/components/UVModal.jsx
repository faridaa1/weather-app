import WeatherData from "./WeatherData";
function UVModal({weatherData,aqiData, open, onClose}) {
  let temperatureUnit = localStorage.getItem("Temperature");
  if(!open) return null
  return (
      <div onClick={onClose} className="uv-modal-overlay">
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
                <p className="modal-text-value">{aqiData?.currentConditions?.aqieur}</p>
              </div>
            </div>


            {temperatureUnit === "Celcius" ? (

              <div className="modal-temp-info">
              <div className="modal-text-container">
                <p className="modal-text-title">Highest Temperature: </p>
                <p className="modal-text-value">
                  <WeatherData
                messageBefore = {" "}
                alertToGet = {"temperatureAlert"} 
                comparator = {(aqiData?.days[0]?.tempmax).toFixed(1)}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                  </p>
              </div>
              <div className="modal-text-container">
                <p className="modal-text-title">Lowest Temperature: </p>
                <p className="modal-text-value">
                  <WeatherData
                messageBefore = {" "}
                alertToGet = {"temperatureAlert"} 
                comparator = {(aqiData?.days[0]?.tempmin).toFixed(1)}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                  </p>
              </div>
              </div>
            ) : (
              <div className="modal-temp-info">
              <div className="modal-text-container">
                <p className="modal-text-title">Highest Temp: </p>
                <p className="modal-text-value">
                  <WeatherData
                messageBefore = {" "}
                alertToGet = {"temperatureAlert"} 
                comparator = {(aqiData?.days[0]?.tempmax * 1.8 + 32).toFixed(1)}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                  
                  </p>
              </div>

              <div className="modal-text-container">
                <p className="modal-text-title">Lowest Temp: </p>
                <p className="modal-text-value">
                <WeatherData
                messageBefore = {" "}
                alertToGet = {"temperatureAlert"} 
                comparator = {(aqiData?.days[0]?.tempmin * 1.8 + 32).toFixed(1)}
                comparedAgainst = {"temperature"}
                extraMessage = {"°"}
                />
                  </p>
              </div>
              </div>
            )}
          </div>
          
        </div>
      </div>
  )
}

export default UVModal