export default function WeatherData({ messageBefore, alertToGet, comparator, comparedAgainst, extraMessage }) {
    const isActive = localStorage.getItem(alertToGet) === "true";
    const value = parseFloat(comparator);
    const minimum = parseFloat(localStorage.getItem(comparedAgainst+"Minimum"));
    const maximum = parseFloat(localStorage.getItem(comparedAgainst+"Maximum"));

    return (
        <span className={isActive && value < minimum ? "orangeText" : (isActive && value > maximum ? "redText" : "")}>
            {messageBefore}{comparator}{extraMessage}
        </span>
    );
}