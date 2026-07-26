import React, { useEffect, useState } from "react";
import "./main.css";
import api from "../../api";
import { Link } from "react-router-dom";

function Brands(props) {
  const [brands, setBrands] = useState([]);
  useEffect(() => {
    api
      .get("/api/brands")
      .then((response) => {
        setBrands(response.data);
      })
      .catch((error) => console.log(error));
  },[]);

  return (
    <>
      <div className="brandWrapper">
        <div className="container">
          <div className="brandHead">
            <div className="Head">{props.title}</div>
            <div className="more">View More &gt; </div>
          </div>
          <div className="brandBox">
            <div className="grid-container-brand">
              {brands &&
                brands.map((item,index) => (
                  <Link key={index} to={`/brands/${item.name}`}>
                  <div className="grid-item-brand">
                    <img src={`../assets/brands/${item.brandImg}`} alt="" />
                  </div>
                  </Link>
              
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Brands;
