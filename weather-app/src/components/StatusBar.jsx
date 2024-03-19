import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../App";

//component for the status bar taking in the value and max value
function StatusBar({value, maxValue}){
  
  //calculates the percentage of the value compared to the max value
  let percentage = value/maxValue*100
  console.log(percentage)

  //creares relevant styles for the status bar
  const progressBarStyle = {
    height: '60%',
    width: '8px',
  };

  //creates relevant styles for the filler
  const fillerStyle = {
    width: '100%',
    height: `${100-percentage}%`,

  };

  //returns the structure of the status bar
  return (
    <div className="progress-bar" style={progressBarStyle}>
      <div className="progress-bar-filler" style={fillerStyle}></div>
    </div>
  );
}

export default StatusBar;