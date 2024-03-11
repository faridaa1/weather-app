import { useState } from 'react';
import SafetyMessages from '../components/SafetyMessages';

function SafetyInfo({weatherData, AQIData}) {

  let safetyMessage = '';
  let message = '';
  let allSafetyMessages = [];

  if (weatherData)
  {let UV = weatherData.current.uv
    if (UV > 3)
    {
      allSafetyMessages.push(<p>Wear sun protection</p>)
    }
    let weatherConditionArray = weatherData.forecast.forecastday[0].hour;

  weatherConditionArray.map((hour) => {
  let weatherCondition = hour.condition.text.toLowerCase()

    if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    }
    if (weatherCondition.includes('sunny')){
      message = 'Wear light clothing & sunglasses'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    }  
    if (weatherCondition.includes('freezing')) {
      message = 'Wear a coat to combat the cold'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } 
    if (weatherCondition.includes('rain') || weatherCondition.includes('drizzle')){
      message = 'Take an umbrella'
      allSafetyMessages.push(<p>{message}</p>)
      allSafetyMessages.push(<p>Rain may neagtively impact equipment</p>)
      safetyMessage = message;
    } 
    if (weatherCondition.includes('sleet')) {
      message = 'Sleet may negatively impact equipment safety'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } 
    if (weatherCondition.includes('snow')) {
      message = 'Snow may negatively impact equipment safety'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } 
    if (weatherCondition.includes('ice pellets')) {
        message = 'Ice pellets may negatively impact equipment safety'
        allSafetyMessages.push(<p>{message}</p>)
        safetyMessage = message;
    } 
    if (weatherCondition.includes('thunder')) {
      message = 'Potentially unsafe to work with thunder'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } 
    if (weatherCondition.includes('blizzard')) {
      message = 'Blizzard poses personal and equipment safety issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } 
    if (allSafetyMessages.length === 0) {
      safetyMessage = 'No message';
    }
})}

if (AQIData) {
  let AQI = AQIData.currentConditions.aqieur
  if (AQI > 3) {
    allSafetyMessages.push(<p>Wear a mask to tackle the poor air quality.</p>)
  }}

  const [showSafetyMessages, setShowSafetyMessages] = useState(false);

  const handleClick = () => {
    setShowSafetyMessages(!showSafetyMessages);
  }

  return (
    <>
    <div id="safetyInfoBox" className="info-box">
      <button className="info-box-details" onClick={handleClick}>
        {safetyMessage}
        </button>
        {allSafetyMessages.length > 0 && showSafetyMessages && <SafetyMessages safetyMessages={allSafetyMessages}/>}
    </div>
    </>
  )

}

export default SafetyInfo