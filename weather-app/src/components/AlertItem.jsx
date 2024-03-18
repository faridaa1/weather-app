import { useState, useEffect } from "react";

// Displays threshold inputs
export default function AlertItem({alertName, minimumThresholdErrorMessage, maximumThresholdErrorMessage, setMinimumThresholdErrorMessage, setMaximumThresholdErrorMessage, unit, format, minimumThresholdNeeded, alertItemName}) {
    /* Prop Reasonings:
       alertName:- Used to display alert name 
       minimumThresholdErrorMessage:- Stores state of error message of the minimum threshold input
       maximumThresholdErrorMessage:- Stores state of error message of the maximum threshold input
       setMinimumThresholdErrorMessage:- Calls function that sets error message of the minimum threshold
       setMaximumThresholdErrorMessage- Calls function that sets error message of the maximum threshold
       unit:- Used to determine what the placeholder text should be for the input
       format:- Used to validate the inputs
       minimumThresholdNeeded:- Used to determine if AlertItem requires a minimum threshold
       alertItemName:- Used to determine the alert minimum/maximum key stored in localStorage */

      
    // Clears previous error messages when component renders for the first time
       useEffect(() => {
        setMinimumThresholdErrorMessage(null);
        setMaximumThresholdErrorMessage(null);
    }, []); 

    let alertMinimumName;
    if(minimumThresholdNeeded) {
        alertMinimumName = alertItemName+"Minimum" /* Stores name of alertMinimum key in localStorage */
    }
    let alertMaximumName = alertItemName+"Maximum" /* Stores name of alertMaximum key in localStorage */


    // Used to store the inputs before setting it in local storage
    const[minimumValue, setMinimumValue] = useState(localStorage.getItem(alertMinimumName))
    const[maximumValue, setMaximumValue] = useState(localStorage.getItem(alertMaximumName))

    // Validates alert input to ensure it follows the format in prop
    function validateAlertInput(event, setErrorMessage, messageType, setValue) {
        let input = event.target.value;
        setValue(input) // Updates value stored

        // Tests input against provided format
        if (!(format).test(input)) {
            console.log(input)
            if (input === "") {
                console.log(input)
                setErrorMessage("Enter a value") 
            }
            else if (alertItemName === "windSpeed" || alertItemName === "precipitation" || alertItemName === "humidity") {
                setErrorMessage("Number cannot be negative")
            } else {
                setErrorMessage("Enter a valid number") 
            }
            return
        } 

        /* Ensuring maximum value is above minimum value, and vice versa 
           Only needed for temperature *alert name as it is the only one with minimum and maximum thresholds */
        if (alertItemName === "temperature") {

            // Checks maximum value input with minimum value if it exists in localStorage
            if (minimumValue !== null && messageType === "maximumThresholdMessage") { 

                // Checks if maximum is less than minimum
                if (parseFloat(input) <= parseFloat(minimumValue)) {
                    setErrorMessage("Must be more than minimum temperature")
                    return
                } else {
                    /* In the event that the minimumValue was not stored in localStorage previosuly (as it was invalid), it can now be 
                    stored as it's less than the maximum value */
                    localStorage.setItem(alertMinimumName, minimumValue)
                }
            } 
            
            // Checks minimum value input with maximum value if it exists in localStorage
            else if (maximumValue !== null && messageType === "minimumThresholdMessage") {

                // Checks if minimum is more than maximum
                if (parseFloat(input) >= parseFloat(maximumValue)) {
                    setErrorMessage("Must be less than maximum temperature")
                    return
                } else {
                    /* In the event that the maximumValue was not stored in localStorage previosuly (as it was invalid), it can now be 
                    stored as it's more than the minimum value */
                    localStorage.setItem(alertMaximumName, maximumValue)
                }
            }
            
        }

        // Remove previous error messages
        // setMinimumThresholdErrorMessage(null) 
        // setMaximumThresholdErrorMessage(null)
        setErrorMessage(null)
        
        // Updating values in localStorage when input is valid
        if (messageType === "minimumThresholdMessage") {
            localStorage.setItem(alertMinimumName, input)

            /* If the minimum value is valid, the maximum value must also be valid (so can have prior error messages cleared)
               This is to double check the minimum value is not empty */
            if (maximumValue !== "") {
                setMaximumThresholdErrorMessage(null) 
            }

        } else {
            localStorage.setItem(alertMaximumName, input)
            console.log(minimumValue) 

            /* If the maximum value is valid, the minimum value must also be valid (so can have prior error messages cleared)
               This is to double check the minimum value is not empty */
            if (minimumValue !== "") {
                setMinimumThresholdErrorMessage(null) 
            }
        }
    }

    
    // Displays div allowing users to configure the alert threshold(s)
    return (
        <>
            { // Only shows this message if a minimum threshold is needed 
            minimumThresholdNeeded && 

            // Designing div
            <div className='setting-item'>
                <p>{alertName} in <span className='orange-text'>ORANGE</span> When Below</p>
                <div className='alert-container'>
                    <input className= "alert-input" 
                    placeholder={unit}
                    type="number" 
                    // Storage of default value makes it easier for construction workers to retrieve previous values
                    defaultValue={localStorage.getItem(alertMinimumName)} 
                    onChange={(event) => validateAlertInput(event, setMinimumThresholdErrorMessage, "minimumThresholdMessage", setMinimumValue)}/> 

                    {/* Display error message if it has a value */}
                    {minimumThresholdErrorMessage !== null && (<p>{minimumThresholdErrorMessage}</p>)}
                </div>
            </div> 
            }

            {/* Designing div */}
            <div className='setting-item'>    
                <p>{alertName} in <span className='red-text'>RED</span> When Above</p>
                <div className='alert-container'>
                    <input className= "alert-input" 
                    placeholder={unit}
                    // Storage of default value makes it easier for construction workers to retrieve previous values
                    defaultValue={localStorage.getItem(alertMaximumName)}
                    type="number" 
                    onChange={(event) => validateAlertInput(event, setMaximumThresholdErrorMessage, "maximumThresholdMessage", setMaximumValue)}/> 

                    {/* Display error message if it has a value */}
                    {maximumThresholdErrorMessage !== null && (<p>{maximumThresholdErrorMessage}</p>)}
                </div>
            </div>
        </>
    )
}