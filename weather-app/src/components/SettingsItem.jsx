import React, {useState, useEffect} from 'react';


function SettingsItem({item, options, onSelect}) {

    const [selectedItem, setSelectedItem] = useState(() =>localStorage.getItem(item) || options[0]);

    const selected = (event) => {
        const selectedValue = event.target.value;
        setSelectedItem(selectedValue);
        onSelect(selectedValue);
    }

    const defaultSelected = () => {onSelect(selectedItem)};

    useEffect (() => {
        localStorage.setItem(item,selectedItem);
    }, [item, selectedItem])
    return(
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
    )
}

export default SettingsItem;
