import React from "react";
import "./main.css";
import TopProduct from "../../commonComponents/topProduct/topProduct";

function TopRated(props) {
  const category = props.category;
  const productData = props.data;
  const filteredData = [];
  productData.forEach((item) => {
    if (item.category === category) {
      filteredData.push(item);
    }
  });

  const firstHalf = filteredData.length / 2;
  const firstHalfData = filteredData.slice(0,firstHalf);
  const secondHalfData = filteredData.slice(firstHalf);
  return (
    <>
      <div className="topRatedWrapper">
        <div className="container">
          <div className="ratedHead">
            <div className="Head">{props.title}</div>
            <div className="more">View More &gt; </div>
          </div>
          <div className="topRatedGroup">
          <div className="topRatedCard">
           
            {firstHalfData.map((item, index) => (
               
              <TopProduct key={index} cardData={item} />
         
            ))}
                 </div>
          
           <div className="topRatedCard">
             {secondHalfData.map((item, index) => (
              
              <TopProduct key={index} cardData={item} />
              
            ))}
           </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TopRated;
