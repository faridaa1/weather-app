const IconPaths = new Map([
  ['Slightly cloudy', '../src/assets/weatherIcons/slightly_cloudy.svg' ],
  ['Light rain', '../src/assets/weatherIcons/light_rain.svg' ],
  ['Light drizzle', '../src/assets/weatherIcons/light_drizzle.svg' ],
  ['Mist', '../src/assets/weatherIcons/mist.svg' ],
  ['Patchy light rain', '../src/assets/weatherIcons/patchy_light_rain.svg' ],
  ['Moderate rain', '../src/assets/weatherIcons/moderate_rain.svg' ],
  ['Partly cloudy', '../src/assets/weatherIcons/moderate_rain.svg' ],
  ['Patchy rain nearby', '../src/assets/weatherIcons/moderate_rain.svg' ],
  ['Sunny', '../src/assets/weatherIcons/moderate_rain.svg' ],
])

function getIconPath(text) {
  return IconPaths.get(text) || '../src/assets/react.svg'
}

export default getIconPath