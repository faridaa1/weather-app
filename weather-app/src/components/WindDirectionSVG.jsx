import React from 'react';

const WindDirectionSVG = ({ direction }) => (
  <svg width="100" height="176" viewBox="0 0 100 176" fill="none" xmlns="http://www.w3.org/2000/svg"
  style={{
    transform: `rotate(${direction}deg)`, }}
  >
    <circle cx="50" cy="126" r="46" stroke="black" stroke-width="8" />
    <path
      d="M52.8284 1.17157C51.2663 -0.390524 48.7337 -0.390524 47.1716 1.17157L21.7157 26.6274C20.1536 28.1895 20.1536 30.7222 21.7157 32.2843C23.2778 33.8464 25.8105 33.8464 27.3726 32.2843L50 9.65685L72.6274 32.2843C74.1895 33.8464 76.7222 33.8464 78.2843 32.2843C79.8464 30.7222 79.8464 28.1895 78.2843 26.6274L52.8284 1.17157ZM54 76L54 4H46L46 76H54Z"
      fill="black"
    />
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="40" fontWeight="bold" fill="black"
    style={{
        transform: `rotate(${-direction}deg)`, }}>
      {direction}
    </text>
  </svg>
);

export default WindDirectionSVG;