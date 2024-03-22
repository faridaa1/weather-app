// Performing necessary import
import { useState } from "react"

// Displays help icon users can click for information on the functionalities available
export default function HelpIcon({messages}) {

    // Keeps track of whether icon has been clicked/hovered or not so its contents can be displayed
    const [displayMessage, setDisplayMessage] = useState(false)

    // Function that updates the state of button click/hover
    function handleDisplayMessage() {
        setDisplayMessage(!displayMessage)
    }

    // Conveting each message to an li element so it can be displayed on separate lines
    let messagesDisplayed = []


    // No need to be stored as list item if there is only one element to print
    if (messages.length === 1) {
        messagesDisplayed.push(<span key={0}> {messages} </span>)
    } else {
        messagesDisplayed = messages.map((message, index) => (
            <li key={index}>{message}</li>
    ))
    }

    // Displays help information
    return (
        <div className="help-icon-container">

            {/* Icon is represented as button for clicking */}
            <button className="help-icon" onClick={handleDisplayMessage} onMouseEnter={handleDisplayMessage} >
                <img src="src/assets/buttonIcons/help.svg" alt="?"/>
            </button>

            {/* Displays help message when button has been clicked*/}
            {displayMessage && 
            <div className="help-icon-message-container"> 
                <div className="help-icon-messages">
                    {/* Close modal on click */}
                    <div className="help-header">
                        <p className="help-heading">Help</p>
                        <div className="help-icon-close-button" onClick={handleDisplayMessage}>X</div>
                    </div>
                    <div className="help-icon-message">
                        {messagesDisplayed}
                    </div> 
                </div> 
            </div>
            }
        </div>
    )
}