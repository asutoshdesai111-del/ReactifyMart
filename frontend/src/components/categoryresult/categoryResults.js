import React, { useEffect, useState } from 'react';
import './main.css';
import api from '../../api';
import MatchedCategory from '../matchedCategory/matchedCategory';
import { useParams } from 'react-router-dom';

function CategoryResults() {
  const [data, setData] = useState([]);
    const {category} = useParams();
    useEffect(() => {
        api.get("/api/products").then((response) => {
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