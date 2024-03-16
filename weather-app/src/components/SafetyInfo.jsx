import { useState } from 'react';
import SafetyMessages from '../components/SafetyMessages';

function SafetyInfo({weatherData, AQIData}) {

  let safetyMessage = '';
  let message = '';

  let key = 0;
  let safetyMessagesToChooseFrom = ['Weather may cause visibility issues', 'Wear light clothing & sunglasses', 'Wear a coat to combat the cold', 'Rain may neagtively impact equipment',
  'Sleet may negatively impact equipment safety', 'Snow may negatively impact equipment safety', 'Ice pellets may negatively impact equipment safety',
  'Potentially unsafe to work with thunder', 'Blizzard poses personal and equipment safety issues']

  let allSafetyMessages = [];

  if (AQIData) {
    let AQI = AQIData.currentConditions.aqieur
    if (AQI > 3) {
      allSafetyMessages.push(<li key={key}>Wear a mask to tackle the poor air quality</li>)
      key+=1;
    }}

  if (weatherData)
  {let UV = weatherData.current.uv
    if (UV > 3)
    {
      allSafetyMessages.push(<li key={key}>Wear sun protection</li>)
      key+=1
    }
    let weatherConditionArray = weatherData.forecast.forecastday[0].hour;

  weatherConditionArray.map((hour) => {
  let weatherCondition = hour.condition.text.toLowerCase()
    if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')){
      message = safetyMessagesToChooseFrom[0]
      if (!allSafetyMessages.some((element) => element.props.children.includes(message)))
      {
      allSafetyMessages.push(<li key={key}>{message}</li>) 
      key+=1
    }
    }
    else if (weatherCondition.includes('sunny')){
      message = safetyMessagesToChooseFrom[1]
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li key={key}>{message}</li>)
      key+=1
      }
    }  
    else if (weatherCondition.includes('freezing')) {
      message = safetyMessagesToChooseFrom[2]
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li key={key}>{message}</li>)
      key+=1
      }
    } else if (weatherCondition.includes('rain') || weatherCondition.includes('drizzle')){
      message = 'Take an umbrella'
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {

      allSafetyMessages.push(<li key={key}>{message}</li>)
      key+=1
      allSafetyMessages.push(<li key={key}>{safetyMessagesToChooseFrom[3]}</li>)
      key+=1
      }
    }  
    else if (weatherCondition.includes('sleet')) {
      message = safetyMessagesToChooseFrom[4]
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li key={key}>{message}</li>)
    key+=1 }
    } else if (weatherCondition.includes('snow')) {
      message = safetyMessagesToChooseFrom[5]
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li key={key}>{message}</li>)
    key+=1}
    } else if (weatherCondition.includes('ice pellets')) {
      message = safetyMessagesToChooseFrom[6]
        if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
        allSafetyMessages.push(<li key={key}>{message}</li>)
        key+=1
      }
    } else if (weatherCondition.includes('thunder')) {
      message = safetyMessagesToChooseFrom[7]
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li key={key}>{message}</li>)
      key+=1
      }
    } else if (weatherCondition.includes('blizzard')) {
      message = safetyMessagesToChooseFrom[8]
      if (!allSafetyMessages.some((element) => element.props.children.includes(message))) 
      {
      allSafetyMessages.push(<li key={key}>{message}</li>)
      key+=1
      }
    } 

})}

if (allSafetyMessages.length === 0) {
  safetyMessage = 'No message';
}
else
{
  for (let i = (safetyMessagesToChooseFrom.length-1); i > -1; i--)
  {
    console.log(safetyMessagesToChooseFrom[i],
      allSafetyMessages.includes(safetyMessagesToChooseFrom[i]) ,allSafetyMessages)
    if (allSafetyMessages.some((element) => element.props.children.includes(safetyMessagesToChooseFrom[i])))
    {
      safetyMessage = safetyMessagesToChooseFrom[i]
      break
    }
  }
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