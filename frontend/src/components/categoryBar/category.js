import React, { useEffect, useState } from 'react'
import './main.css'
import CategoryBox from '../../commonComponents/categoryBox/categoryBox'
import axios from 'axios'

function Category() {

  const [categoryData, setCategoryData] = useState([]);

  useEffect(()=>{
    axios.get("http://127.0.0.1:3001/api/categories")
    .then((response)=>{
      setCategoryData(response.data);
    })
    .catch(err=>{
      console.log(err)
    })
  },[])

  return (
    <>
    <div className='container'>
    <div className='categoryWrap'>
        <div className='categoryHead'>Hot Shot <span className='span'>Category</span></div>
        <div className='catSec'>
         

{categoryData.map((item,index) => (
  <CategoryBox key={index} title={item.name} img={item.img}/>
))}
        </div>

    </div>
    </div>

    </>
  )
}

export default Category