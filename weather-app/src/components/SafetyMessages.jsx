/* Defines layout of safety messages box 
   The purpose of the box is to provide users with information on what they should do
   in relation to the weather */
export default function SafetyMessages({safetyMessages, handleClick}) {

  return (
    <div className="safety-messages-box">
      <div className="safety-messages-content">
        <div className="safety-header">
          <p className="safety-messages-heading"> Safety Messages</p>

          {/* Closes messages box when X is clicked */}
          <p className="safety-messages-close-button" onClick={handleClick}>X</p>
        </div>
        <div className="safety-messages">{safetyMessages}</div>
      </div>
    </div>
  )

}