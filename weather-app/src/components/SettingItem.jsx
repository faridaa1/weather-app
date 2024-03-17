// Importing dependencies
import React, {useState} from 'react';

// Importing required components
import SettingAlert from '../components/SettingAlert';

/* Used for creating a settings item, consisting of the name of the setting and the options avaialble to
   change its unit */
export default function SettingItem({settingName, options, minimumThresholdNeeded, format, alertItemName, onSelect}) {
    /* Prop Reasonings:
       settingName:- Used to determine what to show to the user as the title of the setting
       options:- Possible setting values i.e. the units of temperature
       minimumThresholdNeeded:- For the AlertItem component. Users can be indicated whether certain setting item 
                        values are above or below specified thresholds; message1 allows users to enter a minimum 
                        value they should be alerted of. This prop is a boolean as it is not needed for 
                        Precipitation and Humdity SettingItems as there is not typically a problem with e.g. wind 
                        speeds being lower than 10000mph, thus construction workers do not require notification of this
        format:- For the AlertItem component. As users enter their specified thresholds, the values allowed must be 
                validated against - provided by this prop
        alertItemName:- This is provided so that the AlertItem component can add the minimum/maximum SettingItem threshold
                        into a database, using the name provided
        onSelect:- Function used to upade the value in local storage when the user selects a new unit */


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
            <div className="setting-item">
                <p>{settingName}</p>

                {/* Option dropdown menu */}
                <select value={selectedItem} onChange={selected}>
                    {options.map((option) => (
                        <option value={option} key={option}>{option}</option>
                    ))}
                </select>
            </div>

            {/* SettingAlert called so each SettingItem can have a corresponding alert system */}
                                
            <SettingAlert
            alertName={settingName} 
            unit={selectedItem} 
            minimumThresholdNeeded={minimumThresholdNeeded} 
            format={format} 
            alertItemName={alertItemName}/>
        </>
    )
}