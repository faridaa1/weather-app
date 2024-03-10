const IconPaths = new Map([
  ['Slightly cloudy', '../src/assets/weatherIcons/slightly_cloudy.svg' ],
  ['Moderate rain', '../src/assets/weatherIcons/moderate_rain.svg' ],
  ['Partly cloudy', '../src/assets/weatherIcons/moderate_rain.svg' ],
  ['Patchy rain nearby', '../src/assets/weatherIcons/moderate_rain.svg' ],
  ['Sunny', '../src/assets/weatherIcons/moderate_rain.svg' ],
])

function getIconPath(text) {
  return IconPaths.get(text) || '../src/assets/react.svg'
}

export default getIconPath