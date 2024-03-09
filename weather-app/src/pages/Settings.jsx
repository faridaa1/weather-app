import React, {useState } from 'react';
import SettingsItem from '../components/SettingsItem';

function Settings() {
    const [toggled, setToggled] = useState(false);

    return (
        <div className="settings">
            <h1 className="settingsHeader">Settings</h1>
            <div className="settingsContainer">
                <div className="settingsItem">
                    <p>Theme</p>
                    <button className={`themeToggle ${toggled ? "toggled" : ""}`} onClick={() => setToggled(!toggled)}>
                    <div className='toggleThumb'></div>
                    </button>
                </div>

                <SettingsItem item={"Temperature"} options={["Celcius","Farenheit"]} 
                onSelect = {(selectedItem) => {sessionStorage.setItem("Temperature", selectedItem)}}/>

                <SettingsItem item={"Wind Speed"} options={["km/h","mph"]}
                onSelect = {(selectedItem) => {sessionStorage.setItem("Wind Speed", selectedItem)}}/>
                <SettingsItem item={"Precipitation"} options={["mm","in"]}
                onSelect = {(selectedItem) => {sessionStorage.setItem("Precipitation", selectedItem)}}/>

            </div>
        </div>

    )

}   

export default Settings