/* Used to display certain weather data in red, or orange depending on whether it is above, or below a minimum threshold 
   potentially set by a user */
export default function WeatherData({ messageBefore, extraMessage, alertToGet, comparator, comparedAgainst }) {
    /* Prop Reasonings:
       messageBefore:- This component will may be called within elements such as paragraphs. This ensures that any words that need
                       to be in the specific colour will also receieve this colour. It can also help add a space before a word,
                       since span is used (which doesn't add spaces before a word) 
       extraMessage:- There may be subsequent text that needs to be in the specific colour. It can also allow the addition of a space 
                      after a word, since span is used (which doesn't add spaces after a word) 
       alertToGet:- Used to find the key in local storage for an alert. This determines if the alert is on so that the colours can be
                    shown in the event that the alert is on
       comparator:- This is the weather data that will be compared against when determining if the value is above or below the threshold 
       comparedAgainst:- This is used to find the minimum/maximum threshold keys from localStorage, so that the comparator can be compared 
                         against it */

    // Determines if the alert is on
    const alertIsActive = localStorage.getItem(alertToGet) === "true";

    // Converts value into float as in localStorage it is in String
    const value = parseFloat(comparator);

    // Find the maximum and minimum threshold values in localStorage

    let minimumThresholdValue = null // Not all alerts have a minimum value, so first check if the key exists 
    if (localStorage.getItem(comparedAgainst+"Minimum") !== null) {
        minimumThresholdValue = parseFloat(localStorage.getItem(comparedAgainst+"Minimum"));
    } 
    const maximumThresholdValue = parseFloat(localStorage.getItem(comparedAgainst+"Maximum"));


    // Potenitally displays weather data in specified colour
    return (
        /* Compares data against values in localStorage if alert is on, adding the classes red/orange text to the data if applicable 
           If there is no minimum value (== null), there is no need to check the value against a minimumThresholdValue */
        minimumThresholdValue !== null ? (
            <span className={alertIsActive && value < minimumThresholdValue ? "orange-text" : (alertIsActive && value > maximumThresholdValue ? "red-text" : "")}>
                {messageBefore}{comparator}{extraMessage}
            </span>
        ) : (
            <span className={alertIsActive && value > maximumThresholdValue ? "red-text" : ""}>
                {messageBefore}{comparator}{extraMessage}
            </span>
        )
    );
}