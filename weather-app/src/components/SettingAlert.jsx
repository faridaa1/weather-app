// Importing dependency
import React, {useState} from 'react';

// Importing required component
import AlertItem from './AlertItem';

// Used to display a setting alert
export default function SettingsAlert({alertName, unit, minimumThresholdNeeded, format, alertItemName}) {
    /* Prop Reasonings:
       alertName:- Used to determine what to show to the user as the title of the alert
       unit:- For the AlertItem component. When a user enters an input, the unit will be placeholder in the input field to ensure their data entered is in 
              accordance with the unit 
       minimumThresholdNeeded:- For the AlertItem component. Users can be indicated whether certain setting item values are above or below specified thresholds; 
                        minimumThreshold allows users to enter a minimum value they should be alerted of. This prop is a boolean as 
                        it is not needed for Precipitation and Humdity SettingItems as there is not typically a problem with 
                        e.g. wind speeds being lower than 100mph, thus construction workers do not require notification of this
       format:- For the AlertItem component. As users enter their specified thresholds, the values allowed must be validated against - provided by this prop
       alertItemName:- This is provided so that the AlertItem component can add the minimum/maximum SettingItem threshold into a 
                       localStorage, using the name provided */

    // Each input can have a corresponding error message
    const [minimumThresholdErrorMessage, setMinimumThresholdErrorMessage] = useState(null)
    const [maximumThresholdErrorMessage, setMaximumThresholdErrorMessage] = useState(null)

    // Used to store the name the alert will be referenced via in localStorage
    const localStorageAlertName = alertItemName+"Alert"

    // Used to update the alert stored in localStorage
    const [alert, setAlert] = useState(() => {
        return localStorage.getItem(localStorageAlertName) ? localStorage.getItem(localStorageAlertName) === "true" : false
    })

    // Initialises alert status in localStorage if not set already (default is false)
    if (localStorage.getItem(localStorageAlertName) === null) {
        localStorage.setItem(localStorageAlertName,"false")
    }

    // Updates alert value in local storage, and its state when button is toggled
    const handleAlertToggle = () => {
        localStorage.setItem(localStorageAlertName,(!alert).toString())
        setAlert(!alert)
    }

    // Displays alert name and toggle
    return(
        <>
            <div className='setting-item'>
                <p>{alertName} Alerts</p>

                {/* Adds alert-active class to button if alert is on, this allows relevant styling to be applied when the toggle in on */}
                <button className={`toggle ${localStorage.getItem(localStorageAlertName) === "true" ? 'alert-active' : ''}`} onClick={handleAlertToggle}>
                    <div className='toggle-thumb'></div> {/* Used to create toggle thumb */}
                </button>
            </div>

            {/* Shows possible alert thresholds if user has set alert to on */}
            {
                localStorage.getItem(localStorageAlertName) === "true" &&
                <AlertItem 
                alertName = {alertName}
                minimumThresholdErrorMessage = {minimumThresholdErrorMessage}
                maximumThresholdErrorMessage = {maximumThresholdErrorMessage}
                setMinimumThresholdErrorMessage = {setMinimumThresholdErrorMessage}
                setMaximumThresholdErrorMessage = {setMaximumThresholdErrorMessage}
                unit = {unit}
                format = {format}
                minimumThresholdNeeded={minimumThresholdNeeded}
                alertItemName = {alertItemName}/>
            }   
        </>
    )
}