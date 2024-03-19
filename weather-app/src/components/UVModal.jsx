import WeatherData from "./WeatherData";
//component for the uv and air quality modal
function UVModal({weatherData,aqiData, open, onClose}) {
  let temperatureUnit = localStorage.getItem("temperature");
  if(!open) return null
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
                <p className="modal-text-value">{aqiData?.currentConditions?.aqieur}</p>
              </div>
            </div>

            {/* if the temperature unit is set to Celcius, display the temperature in Celcius, else display it in Fahrenheit */}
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
                //converts the temperature from celcius to fahrenheit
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
                //converts the temperature from celcius to fahrenheit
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