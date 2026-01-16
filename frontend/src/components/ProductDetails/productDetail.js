import React from "react";
import "./productDetails.css";
import { useNavigate } from "react-router-dom";

function ProductDetail(props) {
  const product = props.pageData;
  const navigate = useNavigate();

  const handleBuyNowClick = () => {
    navigate(`/product/${proUrl(product.title)}/purchase`);
  };

  function proUrl(item){
    return item.replaceAll(' ','-').replaceAll('.','').toLowerCase();
  }
  return (
    <>
      <div className="productDetailWrapper">
        <div className="container">
          <div className="row">
            <div className="col-md-5">
              <div className="mainImage">
                <img src={`${process.env.PUBLIC_URL}/assets/actors/${product.productBannerImg}`} alt=""/>
              </div>
              <div className="supportiveImages">
                <div className="supImg">
                  {product.referenceImg.ref.map((item)=>(
                    <div className="itemSup">
                    <img src={`${process.env.PUBLIC_URL}/assets/actors/${item.refImg}`} alt=""/>
                  </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-md-7">
              <div className="productName">{product.title}</div>
              <div className="productDesc">
            {product.description}
              </div>
              <div className="productShare">
                <div className="discount">{product.discount}% Off</div>
                <div className="shareTag">
                  <div className="shareIcon">
                    <img src={`${process.env.PUBLIC_URL}/assets/shareIcn.svg`} alt=""/>
                  </div>
                  <div className="shareText">share</div>
                </div>
                </div>
                <div className="available">Available Offers</div>
                {product.offers.map((item, index)=>(
                  <div key={index} className="offers">
                  <div className="offerIcon">
                    <img src={`${process.env.PUBLIC_URL}/assets/offer.svg`} alt=""/>
                  </div>
                  <div className="offerDetail">
                    {item.type}
                  </div>
                </div>
               ))}
                
              
                <div className="proPrice">{product.price}₹</div>
                <div className="d-flex">
                  
                  <div className="proBuy" style={{background:"#e3006d"}} onClick={handleBuyNowClick}>Buy Now</div>
                
               
                {/* <div className="proBuy" style={{background:"#787878"}}>Add to Cart</div> */}
                </div>
                
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetail;
