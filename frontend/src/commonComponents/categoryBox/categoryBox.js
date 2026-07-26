import React from 'react'
import './main.css'
import { Link } from 'react-router-dom'

function CategoryBox(props) {
    const brandName = props.title;
    const brandUrl = () =>{
        return brandName.replace(/ /g, "-").replaceAll(".","").toLowerCase();
      }

  return (
    <>
        <div className='categoryBox'>
            <Link className='redirect' to={`/category/${brandUrl()}`}>
            <div className='box'>
                <div className='boxImage'>
                    <img src= {`${process.env.PUBLIC_URL}/assets/Category/${props.img}`} alt=''/>
                </div>
                <div className='boxTitle'>
                    {props.title}
                </div>
            </div>
            </Link>
            

        </div>
    </>

  )
}

export default CategoryBox