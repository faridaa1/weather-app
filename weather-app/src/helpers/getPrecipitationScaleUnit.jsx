// Ensures that the scale numbers are in line with the unit the user selected in settings
export default function getPrecipitationScaleUnit(values) {

    // Takes in a list of values to display, so they can be returned as a separate div
    let valuesInCorrectUnit = []

    // Determines which unit should be displayed
    const precipitationUnit = localStorage.getItem("precipitation")

    /* The API's units for the map were in mm/h, so the conversion are made based on the unit
       selected by the user. The value is then rounded up for ease. No change needs to be made if
       the user's selected unit is in mm as the value from the API is in mm (therfore 1 is used as
        the conversion factor to signify no change) */
    const conversionFactor = precipitationUnit === "mm" ? 1 : 0.03937008

    values.map((value, index) => {
        let newValue = value*conversionFactor

        // If the value is in inches, it is converted to 2dp as the values are similar otherwise. If it is 0, there is no need for decimal places
        if (precipitationUnit === "in" && newValue !== 0) {
            newValue = newValue.toFixed(2)
        }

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