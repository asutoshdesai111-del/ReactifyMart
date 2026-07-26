import React, { useEffect, useState } from 'react'
import './main.css'
import CategoryBox from '../../commonComponents/categoryBox/categoryBox'
import api from '../../api'

function Category() {

  const [categoryData, setCategoryData] = useState([]);

  useEffect(()=>{
    api.get("/api/categories")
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