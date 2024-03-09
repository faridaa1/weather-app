import  { useState } from 'react';
import { useSearchParams } from 'react-router-dom';



function WindSpeedMap() {

    const [searchParams] = useSearchParams()
    const [latitude] = useState(searchParams.get("latitude"));
    const [longitude] = useState(searchParams.get("longitude"));
    
    console.log(latitude)
    console.log(longitude)
    
    const base_URL = `https://tile.openweathermap.org/map/wind_new/10/${latitude}/${longitude}.png?appid=835161fc08c039035b6a099a5109a68d`

    return (
        <>
        <img src={base_URL} alt="map" />
        </>
    )
}

export default WindSpeedMap;