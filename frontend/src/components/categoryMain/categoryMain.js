import React, { useState } from 'react'
import './main.css'
import CategoryFilter from '../categoryFilters/categoryFilters'
import CategoryResults from '../categoryresult/categoryResults'

function CategoryMain() {
  return (
    <>
    <div className="categoryMainWrapper">
      {/* <div className='row'>
        <div className='col-md-3'>
        <CategoryFilter/>
         
          </div>
        <div className='col-md-9'>
        <CategoryResults/>
        </div>
      </div> */}
      <CategoryResults/>
    </div>
    </>
  )
}

export default CategoryMain