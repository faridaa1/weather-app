// Ensures that the scale numbers are in line with the unit the user selected in settings
export default function getWindSpeedScaleUnit(values) {

    // Takes in a list of values to display, so they can be returned as a separate div
    let valuesInCorrectUnit = []

    // Determines which unit should be displayed
    const windSpeedUnit = localStorage.getItem("windSpeed")

    /* The API's units for the map were in m/s, so the conversion are made based on the unit
       selected by the user. The value is then rounded up for ease */
    const conversionFactor = windSpeedUnit === "km/h" ? 3.6 : 2.23694 
    values.map((value, index) => {
        valuesInCorrectUnit.push(
        <div key={index}>
            {Math.ceil(value*conversionFactor)}
        </div>)
    })

    // Retruns converted values
    return (
        <>
            {valuesInCorrectUnit}  
        </>
    )
}