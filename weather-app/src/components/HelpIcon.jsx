// Importing necessary dependencies
import { useState } from "react"

// Displays help icon users can click for information on the functionalities available
export default function HelpIcon({messages}) {

    // Keeps track of whether icon has been clicked or not so its contents can be displayed
    const[buttonClick, setButtonClick] = useState(false)

    // Function that updates the state of button click
    function handleButtonClick() {
        setButtonClick(!buttonClick)
    }

    // Conveting each message to an li element so it can be displayed on separate lines
    const messagesDisplayed = []

    // No need to be stored as list item if there is only one element to print
    if (messages.length == 1) {
        messagesDisplayed.push(messages)
    } else {
        messagesDisplayed = messages.map((message, index) => (
        <li key={index}>{message}</li>))
    }

    // Displays help information
    return (
        <div className="help-icon-container">

            {/* Icon is represented as button for clicking */}
            <button className="help-icon" onClick={handleButtonClick}>
                <img src="src/assets/buttonIcons/help.svg" alt="?"/>
            </button>

            {/* Displays help message when button has been clicked*/}
            {buttonClick && 
            <div className="help-icon-message-container"> 
                <div className="help-icon-messages">
                    {/* Close modal on click */}
                    <div className="help-icon-close-button" onClick={handleButtonClick}>X</div>
                    <div className="help-icon-message">
                        {messagesDisplayed}
                        </div> 
                </div> 
            </div>
            }

        </div>
    )
}