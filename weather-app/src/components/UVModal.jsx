function UVModal({weatherData,aqiData, open, onClose}) {
  let temperatureUnit = localStorage.getItem("Temperature");
  if(!open) return null
  return (
      <div onClick={onClose} className="uv-modal-overlay">
        <div onClick={(e) => {e.stopPropagation()}} className="uv-modal-container">

          <p onClick={onClose} className="closeButton">X</p>
          <div className="uv-modal-text-container">
            <p>UV Radiation: {weatherData?.current?.uv}</p>
            {aqiData && <p>Air Quality:{aqiData.currentConditions.aqieur}</p>}

            {temperatureUnit === "Celcius" ? (
              <div>
                {aqiData && <p>Highest:{aqiData.days[0].tempmax}°</p>}
                {aqiData && <p>Lowest:{aqiData.days[0].tempmin}°</p>}
              </div>
            ) : (
              <div>
                {aqiData && (
                  <p>Highest:{(aqiData.days[0].tempmax * 1.8 + 32).toFixed(1)}°</p>
                )}
                {aqiData && (
                  <p>Lowest:{(aqiData.days[0].tempmin * 1.8 + 32).toFixed(1)}°</p>
                )}
              </div>
            )}
          </div>
          
        </div>
      </div>
  )
}

export default UVModal