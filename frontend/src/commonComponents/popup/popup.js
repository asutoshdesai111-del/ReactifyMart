import React from 'react'
import './main.css'

function PopUp({ message, onClose }) {
    return (
      <div className="popup">
        <div className="popup-inner">
          <div className='popup-text'>{message}</div>
          <button onClick={onClose} className='popupclose'>Close</button>
        </div>
      </div>
    );
  }
  

export default PopUp