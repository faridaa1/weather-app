// Component for the pin button
function PinButton({iconPath, text}){
  return (
    <div className="pin-button">
      <img  className="pin-button-icon" src={iconPath} alt=""/>
      <p className="pin-button-text">{text}</p>
    </div>
  )
}

export default PinButton