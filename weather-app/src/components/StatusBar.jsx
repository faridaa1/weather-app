function StatusBar({value, maxValue}){
  

  let percentage = value/maxValue*100
  console.log(percentage)

  const progressBarStyle = {
    height: '60%',
    width: '8px',
    backgroundColor: '#101935'
  };

  const fillerStyle = {
    width: '100%',
    height: `${100-percentage}%`, // Set width based on value prop
    backgroundColor: '#CAE1F7',
  };

  return (
    <div style={progressBarStyle}>
      <div style={fillerStyle}></div>
    </div>
  );
}

export default StatusBar;