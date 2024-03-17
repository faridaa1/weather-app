import SettingsAlert from "./SettingsAlert";

export default function AlertSettings({alertName, errorMessage1, errorMessage2, setErrorMessage1, setErrorMessage2, unit, format, message1Needed, alertItemName}) {

    let alertMinimumName;
    if(message1Needed)
    {
        alertMinimumName = alertItemName+"Minimum"
    }
    let alertMaximumName = alertItemName+"Maximum"
    // console.log(alertMinimumName, alertMaximumName)

    function validateAlertInput(event, setErrorMessage, messageType) {
        let input = event.target.value;
        if (!(format).test(input))
        {
            setErrorMessage("Enter a valid number")
            return
        } 
        if (alertItemName === "temperature"){
            if (localStorage.getItem(alertMinimumName) !== null && 
            messageType === "message2") {
                if (parseFloat(event.target.value) <= parseFloat(localStorage.getItem("temperatureMinimum"))) {
            setErrorMessage("Maximum temperature must be more than Minimum temperature")
            return
                }
            } else if (localStorage.getItem(alertMaximumName) !== null && 
            messageType === "message1") {
                if (parseFloat(event.target.value) >= parseFloat(localStorage.getItem("temperatureMaximum"))) {
            setErrorMessage("Minimum temperature must be less than Minimum temperature")
            return
                }}
            
        }
        setErrorMessage(null) // Remove previous error message
        if (messageType === "message1") {
            localStorage.setItem(alertMinimumName, input)
        } else {
            localStorage.setItem(alertMaximumName, input)
        }
    }

    return (
        <>
            {message1Needed && 

            <div className='settingsItem'>
                <p>{alertName} in <span className='orangeText'>ORANGE</span> When Below</p>
                <div className='alertContainer'>
                    <input className= "alertInput" 
                    placeholder={unit}
                    type="number" defaultValue={localStorage.getItem(alertMinimumName)} onChange={(event) => validateAlertInput(event, setErrorMessage1, "message1")}/> 
                    {errorMessage1 !== null && (
                    <p>{errorMessage1}</p>)}
                </div>
            </div> }

            <div className='settingsItem'>    
                <p>{alertName} in <span className='redText'>RED</span> When Above</p>
                <div className='alertContainer'>
                    <input className= "alertInput" 
                    placeholder={unit}
                    defaultValue={localStorage.getItem(alertMaximumName)}
                    type="number" onChange={(event) => validateAlertInput(event, setErrorMessage2, "message2")}/> 
                    {errorMessage2 !== null && (<p>{errorMessage2}</p>)}
                </div>
            </div>
        </>
    )


}