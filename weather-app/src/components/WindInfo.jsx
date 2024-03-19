// Importing relevant dependencies
import StatusBar from "./StatusBar"
import { Link } from "react-router-dom";

// Importing helper function
import getWindSpeed from "../helpers/getWindSpeed";

// Returns wind speed information box
export default function WindInfo({latitude, longitude, windkph, windmph, onMap, locationName}) {

  // Needed to determine what metric the user wants wind speed to be viewed in
  let windSpeedUnit = localStorage.getItem("windSpeed");

  // Defining the structure of the wind info boxS
  return (
    // Sets box as a link to a wind speed map
    <Link to={`/windspeedmap?latitude=${latitude}&longitude=${longitude}&windkph=${windkph}&windmph=${windmph}&location=${locationName}`}>
      <div className="info-box">
          <div id = "wind-info" className="info-box-text">

            {/* If the user is on the map, they will see the location name, allowing it to be easier for them to make comparisons */}
            {onMap && <p className="info-box-location-name">{locationName}</p>}
            <p className="info-box-title">Wind</p>

              {/* Displaying data */}
              <p className='info-box-value'>
                {getWindSpeed(windkph, windmph)}
              </p>
          </div>
        {/* Status bar provides a visual representation of the wind speed level 
            A high bar can be easily seen and changes can be made quickly */}
        <StatusBar value={windSpeedUnit == "km/h" ? (windkph) : (windmph) } maxValue={windSpeedUnit == "km/h" ? (93) : (58)} />
      </div>
    </Link>
  )
}