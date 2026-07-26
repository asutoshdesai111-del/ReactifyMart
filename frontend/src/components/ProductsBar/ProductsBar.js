import React from "react";
import "./main.css";
import Product from "../../commonComponents/Product/product";

function ProductsBar(props) {
  const category = props.category;
  const productData = props.data;
  const filteredData = [];
  productData.forEach((item) => {
    if (item.category === category) {
      filteredData.push(item);
    }
  });
  
  return (
    <>
      <div className="ProductWrap" style={{ background: props.background }}>
        <div className="container">
          {props.title && <div className="ProductHead">
            <div className="Head">{props.title}</div>
            <div className="more">View More &gt; </div>
          </div>}
          

          <div className="prBar">
            {filteredData.map((item, index) => (
              <Product key={index} cardData={item} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductsBar;
