import React, { useEffect, useState } from 'react'
import Header from '../layout/header/header'
import Footer from '../layout/footer/footer'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import MatchedCategory from '../components/matchedCategory/matchedCategory';

function Brand() {
    const [data, setData] = useState([]);
    const {brand} = useParams();

    useEffect(() => {
        // Simulating fetching all products. Ideally, this should be filtered on the backend.
        axios.get("http://127.0.0.1:3001/api/products").then((response) => {
          setData(response.data)
        });
      }, []); // Re-fetch/Filter whenever categories or brand changes

  return (
    <>
    <Header/>
        <div className='resultWrapper'>
            <MatchedCategory type = "brand" category = {brand} data={data} />
        </div>
        <Footer/>
    </>
  );
}

export default Brand