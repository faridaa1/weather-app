import React from 'react';
import WindDirectionSVG from './WindDirectionSVG';

function WindDirection({direction}) {

  return (
    <div>
        <WindDirectionSVG direction={direction}/>
    </div>
  )

}

export default WindDirection