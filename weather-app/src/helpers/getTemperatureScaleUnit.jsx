// Ensures that the scale numbers are in line with the unit the user selected in settings
export default function getTemperatureScaleUnit(values) {

    // Takes in a list of values to display, so they can be returned as a separate div
    let valuesInCorrectUnit = []

    // Determines which unit should be displayed
    const temperatureUnit = localStorage.getItem("temperature")

    /* The API's units for the map were in celcius, so the conversion are made based on the unit
       selected by the user. No change needs to be made if the user's selected unit is in Celcius 
       as the value from the API is in Celcius. The new value in converted into Farenheit otherwise */
    values.map((value, index) => {
        let newValue = temperatureUnit === "Celcius" ? newValue : (value*9/5)+32

        valuesInCorrectUnit.push(
        <div key={index}>
            {newValue}
        </div>)
    })

    // Retruns converted values
    return (
        <>
            {valuesInCorrectUnit}  
        </>
    )
}