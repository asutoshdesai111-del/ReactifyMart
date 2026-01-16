import React, { useEffect, useState } from 'react'
import Header from '../layout/header/header'
import Footer from '../layout/footer/footer'
import CategoryMain from '../components/categoryMain/categoryMain'
import { useLocation } from 'react-router-dom';

function Category() {
  return (
    <>
    <Header/>
    <CategoryMain/>
    <Footer/>
    </>
  )
}

export default Category
