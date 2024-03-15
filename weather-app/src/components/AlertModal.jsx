function AlertModal({weatherData,aqiData, open, onClose}) {
  if(!open) return null
  
  
  let alerts = []
  alerts = JSON.parse(JSON.stringify(weatherData?.alerts?.alert)) || [];
  console.log(alerts)


  return (
    <div onClick={onClose} className="alert-modal-overlay">
      <div onClick={(e) => {e.stopPropagation(), console.log(alerts)}} className="alert-modal-container">

        <p onClick={onClose} className="closeButton">X</p>
          <div className="uv-modal-text-container">

          {(alerts.length === 0) ? (
            <p className="modal-text-title">No alerts</p>
            ) : (
              
              alerts.map((alert, index) => (
                <div key={index} className="modal-text-container">
                  <p className="modal-text-title">{alert?.headline}</p>
                  <p className="modal-text-value">Affected Areas: {alert?.areas}</p>
                </div>
              ))
            )}
        </div>
      </div>
    </div>
  )
}

export default AlertModal