import React, { useEffect, useState } from 'react';
import './main.css';
import SideCategoryBar from '../../commonComponents/sideCategory/sideCategoryBar';
import axios from 'axios';

function CategoryFilter() {
const  [data, setData] = useState([])
  useEffect(() => {
    axios.get("http://127.0.0.1:3001/api/categories")
      .then((response) => {
      setData(response.data);
      })
      .catch((error) => {
        console.error(error);
      })

  }, []);

  return (
    <>
    <div className='filterWrapper'>
     { data && <SideCategoryBar data = {data}/>} 
    </div>
  </>
  );
}

export default CategoryFilter;
