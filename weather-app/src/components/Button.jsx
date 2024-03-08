function Button({iconPath, text}){
  return (
    <div className="button">
      <img  className="button-icon" src={iconPath} alt=""/>
      <p className="button-text">{text}</p>
    </div>
  )
}

export default Button