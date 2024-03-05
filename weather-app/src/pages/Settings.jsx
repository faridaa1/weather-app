import React, {useState } from 'react';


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