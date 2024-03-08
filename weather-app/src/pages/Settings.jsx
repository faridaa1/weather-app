import React, {useState } from 'react';
// import SettingsItem from '../components/SettingsItem';

function Settings() {
    const [toggled, setToggled] = useState(false);
    console.log(sessionStorage.setItem("key", "value"));
    console.log(sessionStorage.getItem("key"));

    return (
        <div className="settings">
            <h1 className="settingsHeader">Settings</h1>
            <div className="settingsContainer">
                {/* <SettingsItem item={"Theme"} options={"Farenheit"}/> */}
                {/* <SettingsItem item={"Theme"} options={["Celcius","Farenheit"]}/> */}
                <div className="settingsItem">
                    <p>Theme</p>
                    <button className={`themeToggle ${toggled ? "toggled" : ""}`} onClick={() => setToggled(!toggled)}>
                    <div className='toggleThumb'></div>
                    </button>
                </div>
                <div className="settingsItem">
                    <p>Temperature</p>
                    <p>Celcius</p>
                </div>
                <div className="settingsItem">
                    <p>Wind Speed</p>
                    <p>km/h</p>
                </div>
                <div className = "settingsItem">
                    <p>Precipitation</p>
                    <p>mm</p>
                </div>
            </div>
        </div>
    )
}   

export default Settings