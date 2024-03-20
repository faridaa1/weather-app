//component for the status bar taking in the value and max value
export default function StatusBar({value, maxValue}){
  
  //calculates the percentage of the value compared to the max value
  let percentage = value/maxValue*100
  console.log(percentage)

  //creates relevant styles for the filler
  const fillerStyle = {
    height: `${100-percentage}%`,
  };

  //returns the structure of the status bar
  return (
    <div className="progress-bar">
      <div className="progress-bar-filler" style={fillerStyle}></div>
    </div>
  );
}