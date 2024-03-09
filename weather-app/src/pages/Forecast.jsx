import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { LocationContext } from './Home';
import ForecastDetails from '../components/ForecastDetails';


function Forecast() {

    return (
        <div className = "forecastContainer">
            <h1 className='forecastHeader'>Forecast</h1>
            <div>
                <ForecastDetails/>
            </div>
        </div>
    )
}   

export default Forecast;