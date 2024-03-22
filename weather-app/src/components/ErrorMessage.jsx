// Performing necessary import
import { useState } from "react"

// Returns error message so user is informed if something goes wrong
export default function ErrorMessage({message, handleCloseParent}) {

    // Check if box is open
    const [messageOpen, setMessageOpen] = useState(true)

    /* Closes pop up and performs handleClose in caller component in case there is anything that needs to be done
       e.g. when called in Locations, it will need to set locationExists to false so the component can be rerendered
       if needed */
    const handleClose = () => {
      setMessageOpen(false)

      // Checking that there is something to be executed
      if (handleCloseParent !== null)
      {
        handleCloseParent()
      }
    }

    // Display if message is open
    return (
        messageOpen &&
        <div className="location-error-container">
          <div className="location-error">
            <p> 
              {message}
            </p>
            {/* Closing message box on click */}
            <button className="location-close" onClick={() => handleClose()}>X</button>
          </div>
        </div> 
    )
}