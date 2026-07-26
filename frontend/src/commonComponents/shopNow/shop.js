import React from 'react'
import './main.css'
import { Link } from 'react-router-dom'

function Shop(props) {
  return (
    <>
    <div className='button' style={{ background: props.backColor}}>
      <Link className='text-decoration-none' to='/category/all'>
      <div className='btn'>
            <div className='text' style={{color: props.textColor, fontWeight: props.fontWeight}}>Shop Now</div>
            <div className='arrowImg'>
            <img src='../assets/footIcons/greater.svg' alt=''/>
            </div>
        </div>
      </Link>
        
    </div>
    </>
  )
}

export default Shop