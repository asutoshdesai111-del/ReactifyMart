import React from "react";
import "./main.css";
import Product from "../../commonComponents/Product/product";

function MatchedCategory(props) {
  const { category, data, type} = props;
  const formatLower = (text) => {
    return text.toLowerCase();
  };

  let filtered;
  if(type === "category"){
    if (category === "all") {
        filtered = data;
      } else {
        filtered = data.filter(
          (item) => formatLower(item.category) === formatLower(category)
        );
      }
  }else{
      if (category === "all") {
        filtered = data;
      } else {
        filtered = data.filter(
            (item) => item.brand === category
        );
      }
  }


  return (
    <>
    {type === "category" ?<div className="matchedWrapper">
        {filtered.length > 0 ? (
          <>
            <div className="container">
              {category === "all" ? (
                <div className="currentSearch">
                  Current result for
                  <span className="currentCardSearch"> All Category</span>
                </div>
              ) : (
                <div className="currentSearch">
                  Current result for
                  <span className="currentCardSearch">
                 
                    {filtered[0].category} Category
                  </span>
                </div>
              )}
            </div>
            <div className="grid-container">
              {filtered.map((item, index) => (
                <div key={index} className="eachCard">
                  <Product cardData={item} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="container">
            <div className="notFound">No data found !</div>
          </div>
        )}
      </div> :
      
      <div className="matchedWrapper">
      {filtered.length > 0 ? (
        <>
          <div className="container">
            {category === "all" ? (
              <div className="currentSearch">
                Current result for
                <span className="currentCardSearch"> All Brands</span>
              </div>
            ) : (
              <div className="currentSearch">
                Current result for
                <span className="currentCardSearch">
                  
                  {filtered[0].brand.toUpperCase()} Brand
                </span>
              </div>
            )}
          </div>
          <div className="grid-container">
            {filtered.map((item, index) => (
              <div key={index} className="eachCard">
                <Product cardData={item} />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="container">
          <div className="notFound">No data found !</div>
        </div>
      )}
    </div>
      }
      
    </>
  );
}

export default MatchedCategory;
