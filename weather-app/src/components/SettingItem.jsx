// Importing dependencies
import React, {useState} from 'react';

// Importing required components
import SettingAlert from '../components/SettingAlert';

/* Used for creating a settings item, consisting of the name of the setting and the options avaialble to
   change its unit */
export default function SettingItem({settingName, options, onSelect, message1Needed, format, alertItemName}) {

    /* Used to keep track of the user's selected setting
       Sets settings option to first item in the optiosn array if it hasn't been set in local storage
       Local storage used to keep track of the users selection so it remains when they next open the application */
    const [selectedItem, setSelectedItem] = useState(() =>localStorage.getItem(alertItemName) || options[0]); 

    /* Function that keeps track of when the user makes a selectio and calls the prop onSelect, which updates the user's 
       selection in local storage */
    const selected = (event) => {
        const selectedValue = event.target.value;
        setSelectedItem(selectedValue); /* Updates selectedItem state */
        onSelect(selectedValue); /* Calls function that updates value in local storage */
    }

    // Returns div with settings name and a dropdown menu for its options
    return(
        <>
            <div className="settingItem">
                <p>{settingName}</p>

                {/* Option dropdown menu */}
                <select value={selectedItem} onChange={selected}>
                    {options.map((option) => (
                        <option value={option} key={option}>{option}</option>
                    ))}
                </select>
            </div>

            {/* SettingAlert called so each SettingItem can have a corresponding alert system
            
                Different props passed to SettingAlert:
                alertName:- Used to determine what to show to the user as the title of the alert
                unit:- When a user enters an input, the unit will be placeholder in the input field
                       to ensure their data entered is in accordance with the unit 
                message1Needed:- Users can be indicated whether certain setting item values are above or below specified thresholds; 
                                message1 allows users to enter a minimum value they should be alerted of. This prop is a boolean as 
                                it is not needed for Precipitation and Humdity SettingItems as there is not typically a problem with 
                                e.g. wind speeds being lower than 100mph, thus construction workers do not require notification of this
                format:- As users enter their specified thresholds, the values allowed must be validated against - provided by this prop
                alertItemName:- This is provided so that the AlertItem component can add the minimum/maximum SettingItem threshold
                                into a database, using the name provided */}
                                
            <SettingAlert
            alertName={settingName} 
            unit={selectedItem} 
            message1Needed={message1Needed} 
            format={format} 
            alertItemName={alertItemName}/>
        </>
    )
}