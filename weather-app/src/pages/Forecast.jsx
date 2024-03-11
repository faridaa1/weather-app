import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import ForecastDetails from '../components/ForecastDetails';


function Forecast({ weatherData }) {

    return (
        <div className = "forecastContainer">
            <h1 className='forecastHeader'>Forecast</h1>
            <div>
                <ForecastDetails weatherData={ weatherData }/>
            </div>
        </div>
    )
}   

export default Forecast;