// Performing necessary import
import { useState } from "react"

// Returns error message so user is informed if something goes wrong
export default function ErrorMessage({message}) {

    // Check if box is open
    const [messageOpen, setMessageOpen] = useState(true)

    // Display if message is open
    return (
        messageOpen &&
        <div className="location-error-container">
          <div className="location-error">
            <p> 
              {message}
            </p>
            {/* Closing message box on click */}
            <button className="location-close" onClick={() => setMessageOpen(false)}>X</button>
          </div>
        </div> 
    )
}