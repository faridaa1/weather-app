// Performing necessary imports
import { useState } from 'react';
import SafetyMessages from '../components/SafetyMessages';

// Determines the safety information messages
export default function SafetyInfo({weatherData, AQIData}) {
  // Makes use of API data for daily weather, as well as another API which provides the Air Quality Index
  
  // There will be one safety message displayed in the safety information box (the most important one)
  let safetyMessage = '';

  /* Array created for all the possible safety messages to choose from. The key is created to uniquely identify each element
     in the array */
  let key = 0;
  let safetyMessagesToChooseFrom = ['Weather may cause visibility issues', 'Wear light clothing & sunglasses', 'Wear a coat to combat the cold', 'Rain may neagtively impact equipment',
  'Sleet may negatively impact equipment safety', 'Snow may negatively impact equipment safety', 'Ice pellets may negatively impact equipment safety',
  'Potentially unsafe to work with thunder', 'Blizzard poses personal and equipment safety issues']

  // Used to store all safety messages for the day
  let allSafetyMessages = [];

  // Keeps track of the message to add to all safety messages
  let message = '';

  /* If there is AQI data available and the AQI is above 3, add the appropriate message to allSafetyMessages
     It can be dangerous for construction workers to work where there is a high AQI */
  if (AQIData) {
    let AQI = AQIData.currentConditions.aqieur
    if (AQI > 3) {
      allSafetyMessages.push(<li key={key}>Wear a mask to tackle the poor air quality</li>)
      key+=1;
    }}

  /* If there is weather data available, the daily forecast is extracted and compared against to find the relevant safety
     message */
  if (weatherData) {

    // Retrieve UV data - important as high UV levels could put construction workers at risk
    let UV = weatherData.current.uv
    if (UV > 3) {

      // Adds the relevant message each time to allSafetyMessages and increments the key that uniquely identifies the element
      allSafetyMessages.push(<li key={key}>Wear sun protection</li>)
      key+=1
    }
    
    // Each forecast weather condition is iterated through and extracted to find the relevant information
    let weatherConditionArray = weatherData.forecast.forecastday[0].hour;

    weatherConditionArray.map((hour) => {

      // Strogin weather condition text
      let weatherCondition = hour.condition.text.toLowerCase()

      if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')){
        message = safetyMessagesToChooseFrom[0]

        // A check is enforced to only add the element if it does not already exist in the array; no need to duplicate messages
        if (!allSafetyMessages.some((element) => element.props.children.includes(message))) {
          allSafetyMessages.push(<li key={key}>{message}</li>) 
          key+=1
        }
      } else if (weatherCondition.includes('sunny')) {
          message = safetyMessagesToChooseFrom[1]
          if (!allSafetyMessages.some((element) => element.props.children.includes(message))) {
            allSafetyMessages.push(<li key={key}>{message}</li>)
            key+=1
          }
        } else if (weatherCondition.includes('freezing')) {
          message = safetyMessagesToChooseFrom[2]
          if (!allSafetyMessages.some((element) => element.props.children.includes(message))) { 
            allSafetyMessages.push(<li key={key}>{message}</li>)
            key+=1
          }
        } else if (weatherCondition.includes('rain') || weatherCondition.includes('drizzle')) {
          message = 'Take an umbrella'
          if (!allSafetyMessages.some((element) => element.props.children.includes(message))) {
            /* 2 different messages added so workers remember to take an umbrella, and are reminded of the 
              implications of the rain */
            allSafetyMessages.push(<li key={key}>{message}</li>)
            key+=1
            allSafetyMessages.push(<li key={key}>{safetyMessagesToChooseFrom[3]}</li>)
            key+=1
          }
        } else if (weatherCondition.includes('sleet')) {
          message = safetyMessagesToChooseFrom[4]
          if (!allSafetyMessages.some((element) => element.props.children.includes(message))) {
            allSafetyMessages.push(<li key={key}>{message}</li>)
            key+=1 
          }
        } else if (weatherCondition.includes('snow')) {
          message = safetyMessagesToChooseFrom[5]
          if (!allSafetyMessages.some((element) => element.props.children.includes(message))) {
            allSafetyMessages.push(<li key={key}>{message}</li>)
            key+=1
          }
        } else if (weatherCondition.includes('ice pellets')) {
            message = safetyMessagesToChooseFrom[6]
            if (!allSafetyMessages.some((element) => element.props.children.includes(message))) {
              allSafetyMessages.push(<li key={key}>{message}</li>)
              key+=1
            }
        } else if (weatherCondition.includes('thunder')) {
          message = safetyMessagesToChooseFrom[7]
          if (!allSafetyMessages.some((element) => element.props.children.includes(message))) {
            allSafetyMessages.push(<li key={key}>{message}</li>)
            key+=1
          }
        } else if (weatherCondition.includes('blizzard')) {
          message = safetyMessagesToChooseFrom[8]
          if (!allSafetyMessages.some((element) => element.props.children.includes(message))) {
            allSafetyMessages.push(<li key={key}>{message}</li>)
            key+=1
          }
        }
      }
    )
  } 

  // If there are no messages, display this to the user
  if (allSafetyMessages.length === 0) {
    safetyMessage = 'Clear Skies';
  } else {

    /* The safety messages to choose from array was designed in such a way that the most severe weather messages were placed
       towards the end of the array. The array is therefore iterated through backwards to go from the most to the least
       severe weather messages and check is allSafetyMessages includes this message. Once it has been found, it is set as the 
       safetyMessage and the loop ends. Iterating through the possible safety messages backwards ensures that the loop stops when
       the most important safety message is found, and displayed to the user  */
    for (let i = (safetyMessagesToChooseFrom.length-1); i > -1; i--) {
      if (allSafetyMessages.some((element) => element.props.children.includes(safetyMessagesToChooseFrom[i]))) {
        safetyMessage = safetyMessagesToChooseFrom[i]
        break
      }
    }
  }

  // Keeps track of whether the safety information box has been pressed/hovered, to it can be displayed if it has been pressed/hovered
  const [showSafetyMessages, setShowSafetyMessages] = useState(false);

  const handleClick = () => {
    setShowSafetyMessages(!showSafetyMessages);
  }

  // Defines structure of safety information box
  return (
    <>
      <div className="safety-info-box info-box" onMouseEnter={handleClick}>

        {/* Only make button clickable if it has more than one message, as there
            are no other messages to click for */}
        {allSafetyMessages.length < 2 ? (
            <p className='info-box-details'>{safetyMessage}</p>
        ) : (
          <>
            <button className="info-box-details" onClick={handleClick}>
              {safetyMessage}
            </button>

            {/* Show safety messages if the button has been clicked/hovered */}
            {allSafetyMessages.length > 1 
            && showSafetyMessages 
            && <SafetyMessages safetyMessages={allSafetyMessages} handleClick={handleClick}/>}
          </>)}
      </div>
      </>
  )
}