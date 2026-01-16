import React, { useEffect, useState } from 'react';
import './main.css';
import axios from 'axios';
import MatchedCategory from '../matchedCategory/matchedCategory';
import { useParams } from 'react-router-dom';

function CategoryResults() {
  const [data, setData] = useState([]);
    const {category} = useParams();
    useEffect(() => {
        axios.get("http://127.0.0.1:3001/api/products").then((response) => {
          setData(response.data)
        });
      }, []);

  return (
    <>
        <div className='resultWrapper'>
            <MatchedCategory type="category" category = {category} data={data} />
        </div>
    </>
  );
}

export default CategoryResults;