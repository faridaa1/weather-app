import React from 'react';

function WindDirection({direction}) {

  return (
    <div>
        <img className = "windDirectionIcon" src="./src/assets/windDirection.svg" alt="" 
        style={{
            transform: `rotate(${direction}deg)`, }}
        />
        <p className="windDirectionText">{direction}°</p>
    </div>
  )

}

export default WindDirection