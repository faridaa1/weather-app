// Performing necessary imports
import { Link } from "react-router-dom";
import getPrecipitation from "../helpers/getPrecipitation";
import StatusBar from "./StatusBar";

// Displays precipitation information
function PrecipitationInfo({ latitude, longitude, precipin, precipmm, onMap, locationName }) {

  // Stores precipitation unit so status bar is compared against the correct metric
  let precipitationUnit = localStorage.getItem("precipitation");

  // Returns structure of precipitation information box
  return (
    <>
    {/* Box is a link to its corresponding weather map */}
      <Link
        to={`/precipitationmap?latitude=${latitude}&longitude=${longitude}&precipin=${precipin}&precipmm=${precipmm}&location=${locationName}`}
      >
        <div className="info-box">
          <div className="info-box-text">
            {/* If the user is on the map, they will see the location name, allowing it to be easier for them to make comparisons */}
            {onMap && <p className="info-box-location-name">{locationName}</p>}
            <p className="info-box-title">Precipitation</p>
              {/* Retrieving data */}
              <p className="info-box-value">
                {getPrecipitation(precipmm,precipin)}
              </p>
          </div>
          {/* Status bar provides a visual representation of the wind speed level 
            A high bar can be easily seen and changes can be made quickly */}
          <StatusBar
            value={
              precipitationUnit == "mm"
                ? precipmm
                : precipin 
            }
            maxValue={precipitationUnit == "mm" ? 8 : 0.31}
          />
        </div>
      </Link>
    </>
  );
}

export default PrecipitationInfo;
