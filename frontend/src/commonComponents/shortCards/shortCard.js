import React from 'react'
import './main.css'

function ShortCard(props) {
  return (
    <>
    <div className='container'>
    <div className='shortWrapper'>
        <div className='shade'>
        <div className='title'>{props.title}</div>
        <div className='btn'>
        <div className='shopBtn'>Shop Now</div>
        </div>
        </div>       
    </div>
    </div>

    </>
  )
}

export default ShortCard