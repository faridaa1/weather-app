import React, {useState, useEffect} from 'react';
import SettingsAlert from '../components/SettingsAlert';


function SettingsItem({item, options, onSelect, message1Needed, format, itemName}) {

    const [selectedItem, setSelectedItem] = useState(() =>localStorage.getItem(item) || options[0]);

    const selected = (event) => {
        const selectedValue = event.target.value;
        setSelectedItem(selectedValue);
        onSelect(selectedValue);
    }

    const defaultSelected = () => {onSelect(selectedItem)};

    useEffect (() => {
        localStorage.setItem(item,selectedItem);
    }, [selectedItem])

    return(
        <>
        <div className="settingsItem">
            <p>{item}</p>
            <select value={selectedItem} onChange={selected} onBlur={defaultSelected}>
                {options.map((option) => (
                    <option value={option} key={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
        <SettingsAlert alertName={item} unit={selectedItem} message1Needed={message1Needed} format={format} itemName={itemName}/>
        </>
    )
}

export default SettingsItem;
