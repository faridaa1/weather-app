// import React, {useState } from 'react';
// import SettingsItem from '../components/SettingsItem';

// function Settings() {
//     const [toggled, setToggled] = useState(false);

//     return (
//         <div className="settings">
//             <h1 className="settingsHeader">Settings</h1>
//             <div className="settingsContainer">
//                 <div className="settingsItem">
//                     <p>Theme</p>
//                     <button className={`themeToggle ${toggled ? "toggled" : ""}`} onClick={() => setToggled(!toggled)}>
//                     <div className='toggleThumb'></div>
//                     </button>
//                 </div>

//                 <SettingsItem item={"Temperature"} options={["Celcius","Farenheit"]} 
//                 onSelect = {(selectedItem) => {localStorage.setItem("Temperature", selectedItem)}}/>

//                 <SettingsItem item={"Wind Speed"} options={["km/h","mph"]}
//                 onSelect = {(selectedItem) => {localStorage.setItem("Wind Speed", selectedItem)}}/>
//                 <SettingsItem item={"Precipitation"} options={["mm","in"]}
//                 onSelect = {(selectedItem) => {localStorage.setItem("Precipitation", selectedItem)}}/>

//             </div>
//         </div>

//     )

// }   

// export default Settings


import React, {useState, useEffect} from 'react';
import SettingsItem from '../components/SettingsItem';
import { ThemeContext } from '../App';
import { useContext } from 'react';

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
                <div className="settingsItem">
                    <p>Theme</p>
                    <button className="themeToggle" onClick={handleThemeToggle}>
                    <div className='toggleThumb'></div>
                    </button>
                </div>

                <SettingsItem item={"Temperature"} options={["Celcius","Farenheit"]} 
                onSelect = {(selectedItem) => {localStorage.setItem("Temperature", selectedItem)}}/>

                <SettingsItem item={"Wind Speed"} options={["km/h","mph"]}
                onSelect = {(selectedItem) => {localStorage.setItem("Wind Speed", selectedItem)}}/>
                <SettingsItem item={"Precipitation"} options={["mm","in"]}
                onSelect = {(selectedItem) => {localStorage.setItem("Precipitation", selectedItem)}}/>

            </div>
        </div>

    )

}   

export default Settings