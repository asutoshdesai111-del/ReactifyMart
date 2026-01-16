import React from "react";
import "./main.css";
import { Link } from "react-router-dom";

function TopProduct(props) {
  const product = props.cardData;
  const shortDesc = product.description.slice(0,40);
  const proUrl = () =>{
    return product.title.replace(/ /g, "-").replaceAll(".","").toLowerCase();
  }
  return (
    <>
      <div className="topCardWrap">
        <div className="topCardImg">
          <img src={`${process.env.PUBLIC_URL}/assets/actors/act3.png`} alt="" />
        </div>
        <div className="topCardDetail">
          <div className="topCardHead">{product.title}</div>
          <div className="topCardDesc">
           {shortDesc}...
          </div>
          <div className="topCardTags">
            <div className="discounts">
              <div className="discountTag">UPTO {product.discount}% OFF</div>
              <div className="discountText">Ratings</div>
              <div className="rating">
                <div className="ratingIcon">
                  <img src= {`${process.env.PUBLIC_URL}/assets/star.svg`} alt=""/>
                </div>
                <div className="ratingNumber">{product.rating}/5.0</div>
              </div>
            </div>
            <Link className="redirect" to={`/product/${proUrl()}`}>
            <div className="values">
              <div className="price">{product.price}₹</div>
              <div className="buyNow">Buy Now</div>
            </div>
            </Link>
            
          </div>
        </div>
      </div>
    </>
  );
}

export default TopProduct;
