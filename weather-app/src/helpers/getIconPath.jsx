const IconPaths = new Map([
  ['Slightly cloudy', '../src/assets/icons/slightly_cloudy.svg' ],
  ['Moderate rain', '../src/assets/icons/moderate_rain.svg' ],
  ['Partly cloudy', '../src/assets/icons/moderate_rain.svg' ],
  ['Patchy rain nearby', '../src/assets/icons/moderate_rain.svg' ],
])

function getIconPath(text) {
  return IconPaths.get(text) || '../src/assets/react.svg'
}

export default getIconPath