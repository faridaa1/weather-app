import { useState } from 'react';
import SafetyMessages from '../components/SafetyMessages';

function SafetyInfo({weatherData, AQIData}) {

  let safetyMessage = '';
  let message = '';
  let allSafetyMessages = [];

  if (AQIData) {
    let AQI = AQIData.currentConditions.aqieur
    if (AQI > 3) {
      allSafetyMessages.push(<p>Wear a mask to tackle the poor air quality.</p>)
    }}

  if (weatherData)
  {let UV = weatherData.current.uv
    if (UV > 3)
    {
      allSafetyMessages.push(<li>Wear sun protection</li>)
    }
    let weatherConditionArray = weatherData.forecast.forecastday[0].hour;

  weatherConditionArray.map((hour) => {
  let weatherCondition = hour.condition.text.toLowerCase()
    if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')){
      message = 'Weather may cause visibility issues'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message)))
      {
      allSafetyMessages.push(<li>{message}</li>) }
    }
    else if (weatherCondition.includes('sunny')){
      message = 'Wear light clothing & sunglasses'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li>{message}</li>)
      }
    }  
    else if (weatherCondition.includes('freezing')) {
      message = 'Wear a coat to combat the cold'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li>{message}</li>)
      }
    } else if (weatherCondition.includes('rain') || weatherCondition.includes('drizzle')){
      message = 'Take an umbrella'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {

      allSafetyMessages.push(<li>{message}</li>)
      allSafetyMessages.push(<li>Rain may neagtively impact equipment</li>)
      }
    }  
    else if (weatherCondition.includes('sleet')) {
      message = 'Sleet may negatively impact equipment safety'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li>{message}</li>) }
    } else if (weatherCondition.includes('snow')) {
      message = 'Snow may negatively impact equipment safety'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li>{message}</li>)}
    } else if (weatherCondition.includes('ice pellets')) {
        message = 'Ice pellets may negatively impact equipment safety'
        if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
        allSafetyMessages.push(<li>{message}</li>)
      }
    } else if (weatherCondition.includes('thunder')) {
      message = 'Potentially unsafe to work with thunder'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li>{message}</li>)
      }
    } else if (weatherCondition.includes('blizzard')) {
      message = 'Blizzard poses personal and equipment safety issues'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li>{message}</li>)
      }
    } 
})}

if (allSafetyMessages.length === 0) {
  safetyMessage = 'No message';
}
else
{
  safetyMessage = allSafetyMessages[allSafetyMessages.length-1].props.children

}


  const [showSafetyMessages, setShowSafetyMessages] = useState(false);

  const handleClick = () => {
    setShowSafetyMessages(!showSafetyMessages);
  }

  return (
    <>
    <div id="safetyInfoBox" className="info-box">
    {allSafetyMessages.length < 1 ? (
        <p className='info-box-details'>{safetyMessage}</p>
    ) : (
      <>
      <button className="info-box-details" onClick={handleClick}>
        {safetyMessage}
        </button>
        {allSafetyMessages.length > 1 && showSafetyMessages && <SafetyMessages safetyMessages={allSafetyMessages} handleClick={handleClick}/>}
        </>)}
    </div>
    </>
  )

}

export default SafetyInfo