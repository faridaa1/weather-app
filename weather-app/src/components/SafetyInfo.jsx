function SafetyInfo({weatherData}) {

  let safetyMessage = '';
  let message = '';
  let allSafetyMessages = [];

  console.log(weatherData)

  if (weatherData)
  {let weatherConditionArray = weatherData.forecast.forecastday[0].hour;

  weatherConditionArray.map((hour) => {
  let weatherCondition = hour.condition.text.toLowerCase()

    if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    }
    else if (weatherCondition.includes('sunny')){
      message = 'Wear light clothing & sunglasses'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('rain') || weatherCondition.includes('drizzle')){
      message = 'Take an umbrella'
      allSafetyMessages.push(<p>{message}</p>)
      allSafetyMessages.push(<p>Rain may neagtively impact equipment</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('thunder')) {
      message = 'Potentially unsafe to work with thunder'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('snow')) {
      message = 'Snow may negatively impact equipment safety'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('blizzard')) {
      message = 'Blizzard poses personal and equipment safety issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('freezing')) {
      message = 'Wear a coat to combat the cold'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else if (weatherCondition.includes('cloudy') || weatherCondition.includes('overcast') || weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
      message = 'Weather may cause visibility issues'
      allSafetyMessages.push(<p>{message}</p>)
      safetyMessage = message;
    } else {
      safetyMessage = 'No message';
    }
})}

  return (
    <>
    <div id="safetyInfoBox" className="info-box">
      <p className="info-box-details">
        {safetyMessage}
        </p>
    </div>
    </>
  )

}

export default SafetyInfo