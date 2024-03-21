// Performing necessary imports
import React, {useContext} from 'react';
import { ThemeContext } from '../App';
import SettingAlert from '../components/SettingAlert';
import SettingItem from '../components/SettingItem';
import Navbar from '../components/Navbar';

// Displays settings availble for configuration
export default function Settings() {

    // Function used to store the theme variable, as well as the function that manages it, from the App.jsx file, so that it can be changed in the settings
    const { theme, toggleTheme } = useContext(ThemeContext)
    console.log("THEME IS",theme)

    // Function toggles theme each time the toggle button is selected
    const handleThemeToggle = () => {
        toggleTheme()

        console.log("HER")
        // Theme stored in local storage to maintain user's preference when reloading the page
        localStorage.setItem('theme', theme === 'lightTheme' ? 'darkTheme' : 'lightTheme');
    };


    // General structure of page
    return (
        <div className="settings">
            <h1 className="settings-header">Settings</h1>

            {/* Container for all settings items */}  
            <div className="settings-container">

                {/* Container for 'Theme' setting name, along with the toggle button */}
                <div className="setting-item theme-toggle">
                    <p>Theme</p>

                    {/* Button created for toggle, with additional div created to mimic toggleThumb */}
                    <button className="toggle" onClick={handleThemeToggle}>
                        <div className='toggle-thumb'></div>
                    </button>
                </div>

                {/* Following section consists of a series of 'SettingItem components
                Each SettingItem will have a separate line on the Settings page */}

                <SettingItem 
                settingName={"Temperature"} 
                options={["Celcius","Farenheit"]} 
                minimumThresholdNeeded={true}
                format={/^-?\d+(\.\d)?$/}
                alertItemName={"temperature"}
                onSelect = {(selectedItem) => {localStorage.setItem("temperature", selectedItem)}
                }/>

                <SettingItem 
                settingName={"Wind Speed"} 
                options={["km/h","mph"]} 
                minimumThresholdNeeded={false}
                format={/^\d+(\.\d)?$/}
                alertItemName={"windSpeed"}
                onSelect = {(selectedItem) => {localStorage.setItem("windSpeed", selectedItem)}
                }/>
                
                <SettingItem 
                settingName={"Precipitation"} 
                options={["mm","in"]} 
                minimumThresholdNeeded={false}
                alertItemName={"precipitation"}
                format={/^\d+(\.\d)?$/}
                onSelect = {(selectedItem) => {localStorage.setItem("precipitation", selectedItem)}
                }/>

                {/* Direct Component call made for Humdity as it doesnt have varying units, so isn't stored in
                    localStorage (unlike the SettingItems above)
                    
                    SettingAlert call made so users can select notification for when Humidity is above a certain level  */}
                    
                <SettingAlert 
                alertName={"Humidity"} 
                unit={"%"} 
                minimumThresholdNeeded={false} 
                format={/^\d+(\.\d)?$/} 
                alertItemName={"humidity"}
                />
            </div>
            <Navbar/>
        </div>
    )
}   