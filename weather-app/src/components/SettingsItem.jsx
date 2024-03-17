import React, {useState, useEffect} from 'react';
import SettingsAlert from '../components/SettingsAlert';

function SettingsItem({settingName, options, onSelect, message1Needed, format, alertItemName}) {

    const [selectedItem, setSelectedItem] = useState(() =>localStorage.getItem(alertItemName) || options[0]);

    const selected = (event) => {
        const selectedValue = event.target.value;
        setSelectedItem(selectedValue);
        onSelect(selectedValue);
    }

    const defaultSelected = () => {onSelect(selectedItem)};

    useEffect (() => {
        localStorage.setItem(alertItemName,selectedItem);
    }, [selectedItem])

    return(
        <>
        <div className="settingsItem">
            <p>{settingName}</p>
            <select value={selectedItem} onChange={selected} onBlur={defaultSelected}>
                {options.map((option) => (
                    <option value={option} key={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
        <SettingsAlert alertName={settingName} unit={selectedItem} message1Needed={message1Needed} format={format} alertItemName={alertItemName}/>
        </>
    )
}

export default SettingsItem;
