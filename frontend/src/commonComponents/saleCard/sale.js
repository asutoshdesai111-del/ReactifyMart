import React from 'react'
import "./main.css"
import Shop from '../shopNow/shop'
function Sale(props) {
  return (
    <>
    <div className='mainSaleBox' style={{backgroundImage : ` linear-gradient(0deg, ${props.background.start} , ${props.background.end}`}}>
        <div className='content'>
            <div className='tag'>{props.tag}</div>
            <div className='headLine'>{props.title}</div>
            <Shop backColor = "#FFE350" textColor = "black" fontWeight="700"/>
        </div>
        <div className='icon'>
        <img src={`${process.env.PUBLIC_URL}/assets/actors/${props.img}.png`} alt="Actor" />
        </div>
    </div>
    </>
  )
}

export default Sale