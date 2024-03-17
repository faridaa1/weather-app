import React, {useState, useEffect} from 'react';
import AlertSettings from './AlertSettings';

export default function SettingsAlert({alertName, unit, format, message1Needed, itemName}) {

    const [errorMessage1, setErrorMessage1] = useState(null)
    const [errorMessage2, setErrorMessage2] = useState(null)

    const [alert, setAlert] = useState(() => {
        return localStorage.getItem(itemName + "Alert") ? localStorage.getItem(itemName + "Alert") === "true" : false
    })

    if (localStorage.getItem(itemName+"Alert") === null) {
        localStorage.setItem(itemName+"Alert","false")
    }

    const handleAlertToggle = () => {
        localStorage.setItem(itemName+"Alert",(!alert).toString())
        setAlert(!alert)
    }

    useEffect(() => {
        // Initialize localStorage value if not set
        if (localStorage.getItem(itemName + "Alert") === null) {
            localStorage.setItem(itemName + "Alert", "false");
        }
    }, [alert]);

    
    console.log(alert)
    return(
    <>
        <div className='settingsItem'>
                <p>{alertName} Alerts</p>
                <button className={`toggle ${localStorage.getItem(itemName+"Alert") === "true" ? 'alertActive' : ''}`} onClick={handleAlertToggle}>
                <div className='toggleThumb'></div>
                </button>
            </div>

            {
                localStorage.getItem(itemName+"Alert") === "true" &&
                <AlertSettings 
                alertName = {alertName}
                errorMessage1 = {errorMessage1}
                errorMessage2 = {errorMessage2}
                setErrorMessage1 = {setErrorMessage1}
                setErrorMessage2 = {setErrorMessage2}
                unit = {unit}
                format = {format}
                itemName = {itemName}
                message1Needed={message1Needed}/>
                }   

    </>

    )
    }