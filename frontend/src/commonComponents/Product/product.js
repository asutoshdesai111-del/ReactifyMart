import React from "react";
import "./main.css";
import { Link } from "react-router-dom";

function Product(props) {
  const data = props.cardData;
  const shortDesc = data.description.slice(0,40);
  const proUrl = () =>{
    return data.title.replace(/ /g, "-").replaceAll(".","").toLowerCase();
  }

  return (
    <>
      <div className="card">
        <div className="cardImg">
        <img src={`${process.env.PUBLIC_URL}/assets/actors/${data.productBannerImg}`} alt=''/>
        </div>
        <div className="cardContent">
          <div className="rating">
            <div className="ratingIcon">
              <img src={`${process.env.PUBLIC_URL}/assets/star.svg`} alt=''/>
            </div>
            <div className="ratingNumber">{data.rating}/5.0</div>
          </div>
          <div className="cardText">
            <div className="cardDetails">
                <div className="cardDetailsHead">
                    {data.title}
                </div>
                <div className="cardDetailsDesc">
                {shortDesc}...
                </div>
            </div>
            <div className="cardValues">
                <div className="cardPrice">{data.price}₹</div>
                <Link
                  className="redirect"
                  to={`/product/${proUrl()}`}
                >
                <div className="buy">
                    Buy Now
                </div>
                </Link>
               
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Product;
