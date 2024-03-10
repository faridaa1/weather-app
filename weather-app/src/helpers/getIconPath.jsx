const IconPaths = new Map([
  ['Slightly cloudy', '../src/assets/weatherIcons/slightly_cloudy.svg' ],
  ['Partly Cloudy ', '../src/assets/weatherIcons/slightly_cloudy.svg' ],
  ['Cloudy ', '../src/assets/weatherIcons/slightly_cloudy.svg' ],
  ['Overcast ', '../src/assets/weatherIcons/slightly_cloudy.svg' ],
  ['Partly cloudy', '../src/assets/weatherIcons/slightly_cloudy.svg' ],
  ['Clear ', '../src/assets/weatherIcons/clear.svg' ],
  ['Light rain', '../src/assets/weatherIcons/light_rain.svg' ],
  ['Light drizzle', '../src/assets/weatherIcons/light_drizzle.svg' ],
  ['rain', '../src/assets/weatherIcons/light_drizzle.svg' ],
  ['Mist', '../src/assets/weatherIcons/mist.svg' ],
  ['Patchy light rain', '../src/assets/weatherIcons/patchy_light_rain.svg' ],
  // ['Patchy rain nearby', '../src/assets/weatherIcons/patchy_light_rain.svg' ],
  ['Moderate rain', '../src/assets/weatherIcons/moderate_rain.svg' ],
  ['Sunny', '../src/assets/weatherIcons/sunny.svg' ],
  ['Light freezing rain', '../src/assets/weatherIcons/light_freezing_rain.svg' ],
])

function getIconPath(text) {
  return IconPaths.get(text) || '../src/assets/react.svg'
}

export default getIconPath