export default function AlertModal({weatherData, open, onClose}) {
  if (!open) return null

  // Storing all alerts
  let alerts = []
  alerts = JSON.parse(JSON.stringify(weatherData?.alerts?.alert)) || [];

  // Returning alert structure
  return (
    <div onClick={onClose} className="alert-modal-overlay">
      {/* What is the stoppropagation for? */}
      <div onClick={(e) => {e.stopPropagation(), console.log(alerts)}} className="alert-modal-container">

        <p onClick={onClose} className="closeButton">X</p>
          <div className="uv-modal-text-container">

          {(alerts.length === 0) ? (
            <p className="modal-text-title">No alerts</p>
            ) : (
              
              /* Layout of alerts page would include a headline and the affected areas, 
                 informing construction workers */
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