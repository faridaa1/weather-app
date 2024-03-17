import React, {useContext} from 'react';
import { ThemeContext } from '../App';
import SettingsAlert from '../components/SettingsAlert';
import SettingsItem from '../components/SettingsItem';

function Settings() {

    const { toggleTheme, theme } = useContext(ThemeContext)

    const handleThemeToggle = () => {
        toggleTheme(); // Use the toggleTheme function from the ThemeContext
        localStorage.setItem('theme', theme === 'lightTheme' ? 'darkTheme' : 'lightTheme');
    };


    return (
        <div className="settings">
            <h1 className="settingsHeader">Settings</h1>
            <div className="settingsContainer">
                <div className="settingsItem themeToggle">
                    <p>Theme</p>
                    <button className="toggle" onClick={handleThemeToggle}>
                    <div className='toggleThumb'></div>
                    </button>
                </div>

                <SettingsItem item={"Temperature"} 
                options={["Celcius","Farenheit"]} 
                message1Needed={true}
                format={/^-?\d+(\.\d)?$/}
                itemName={"temperature"}
                onSelect = {(selectedItem) => {localStorage.setItem("temperature", selectedItem)}}/>

                <SettingsItem item={"Wind Speed"} 
                options={["km/h","mph"]} 
                message1Needed={false}
                format={/^\d+(\.\d)?$/}
                itemName={"windSpeed"}
                onSelect = {(selectedItem) => {localStorage.setItem("windSpeed", selectedItem)}}/>
                
                <SettingsItem item={"Precipitation"} 
                options={["mm","in"]} 
                message1Needed={false}
                itemName={"precipitation"}
                format={/^\d+(\.\d)?$/}
                onSelect = {(selectedItem) => {localStorage.setItem("precipitation", selectedItem)}}/>


                <SettingsAlert alertName={"Humidity"} 
                unit={"%"} 
                message1Needed={false} 
                format={/^\d+(\.\d)?$/} 
                itemName={"humidity"}/>

            </div>
        </div>

    )

}   

export default Settings