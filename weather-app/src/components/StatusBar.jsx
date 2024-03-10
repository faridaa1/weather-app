import { useContext } from "react";
import { ThemeContext } from "../App";

function StatusBar({value, maxValue}){
  
  const theme = useContext(ThemeContext);

  let percentage = value/maxValue*100
  console.log(percentage)

  const progressBarStyle = {
    height: '60%',
    width: '8px',
    backgroundColor: theme === 'lightTheme' ? '#101935' : 'rgba(204, 226, 240, 1)'
  };

  const fillerStyle = {
    width: '100%',
    height: `${100-percentage}%`, // Set width based on value prop
    backgroundColor: theme === 'lightTheme' ? '#CAE1F7' : 'rgba(40, 52, 92, 1)'
  };

  return (
    <div style={progressBarStyle}>
      <div style={fillerStyle}></div>
    </div>
  );
}

export default StatusBar;