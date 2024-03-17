// Importing dependencies
import React, {useContext} from 'react';
import { ThemeContext } from '../App';

// Importing required components
import SettingAlert from '../components/SettingAlert';
import SettingItem from '../components/SettingItem';

// Displays settings availble for configuration
export default function Settings() {

    // Function used to store the theme variable, as well as the function that manages it, from the App.jsx file, so that it can be changed in the settings
    const { theme, toggleTheme } = useContext(ThemeContext)

    // Function toggles theme each time the toggle button is selected
    const handleThemeToggle = () => {
        toggleTheme()

        // Theme stored in local storage to maintain user's preference when reloading the page
        localStorage.setItem('theme', theme === 'lightTheme' ? 'darkTheme' : 'lightTheme');
    };


    // General structure of page
    return (
        <div className="settings">
            <h1 className="settingsHeader">Settings</h1>

            {/* Container for all settings items */}  
            <div className="settingsContainer">

                {/* Container for 'Theme' setting name, along with the toggle button */}
                <div className="settingItem themeToggle">
                    <p>Theme</p>

                    {/* Button created for toggle, with additional div created to mimic toggleThumb */}
                    <button className="toggle" onClick={handleThemeToggle}>
                        <div className='toggleThumb'></div>
                    </button>
                </div>

                {/* Following section consists of a series of 'SettingItem components
                Each SettingItem will have a separate line on the Settings page */}

                <SettingItem 
                settingName={"Temperature"} 
                options={["Celcius","Farenheit"]} 
                message1Needed={true}
                format={/^-?\d+(\.\d)?$/}
                alertItemName={"temperature"}
                onSelect = {(selectedItem) => {localStorage.setItem("temperature", selectedItem)}
                }/>

                <SettingItem 
                settingName={"Wind Speed"} 
                options={["km/h","mph"]} 
                message1Needed={false}
                format={/^\d+(\.\d)?$/}
                alertItemName={"windSpeed"}
                onSelect = {(selectedItem) => {localStorage.setItem("windSpeed", selectedItem)}
                }/>
                
                <SettingItem 
                settingName={"Precipitation"} 
                options={["mm","in"]} 
                message1Needed={false}
                alertItemName={"precipitation"}
                format={/^\d+(\.\d)?$/}
                onSelect = {(selectedItem) => {localStorage.setItem("precipitation", selectedItem)}
                }/>

                {/* Direct Component call made for Humdity as it doesnt have varying units, so isn't stored in
                    localStorage (unlike the SettingItems)
                    
                    SettingAlert call made so users can select notification for when Humidity is above a certain level
                    
                    Different props passed to SettingAlert:
                    alertName:- Displays the Alert name users are potentially selecting
                    unit:- When a user enters an input, the unit will be placeholder in the input field
                           to ensure their data entered is in accordance with the unit 
                    * message1Needed, format, alertItemName explained above */}
                    
                <SettingAlert 
                alertName={"Humidity"} 
                unit={"%"} 
                message1Needed={false} 
                format={/^\d+(\.\d)?$/} 
                alertItemName={"humidity"}
                />
            </div>
        </div>
    )
}   