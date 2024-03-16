export default function SafetyMessages({safetyMessages, handleClick}) {

  return (
    <div className="safetyMessagesBox">
      <div className="safetyMessagesContent">
        <div className="safetyHeader">
          <p className="safetyMessagesHeading"> Safety Messages</p>
          <p className="safetyMessagesCloseButton" onClick={handleClick}>X</p>
        </div>
        <div className="safetyMessages">{safetyMessages}</div>
      </div>
    </div>
  )

}