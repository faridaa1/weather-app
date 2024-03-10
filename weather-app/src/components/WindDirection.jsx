import React from 'react';
import { Router } from 'react-router';

function WindDirection({direction}) {
  let windSpeedUnit = localStorage.getItem("Wind Speed");

  const rotation = `rotate(${direction}deg)`;

  return (
    <>
        <img className = "windDirectionIcon" src="./src/assets/windDirection.svg" alt="" 
        style={{
            transform: `rotate(${direction}deg)`, }}
        />
    </>
  )

}

export default WindDirection