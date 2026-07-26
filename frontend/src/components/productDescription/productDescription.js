import React, { useState } from "react";
import "./main.css";

function ProductDescription(props) {
  const [activeTab, setActiveTab] = useState("description");
  const sellerData = props.pageData.sellerinfo;
  const productDesc = props.pageData.prodata;
  const back = props.bgColor;
  const pad = props.padding;
  return (
    <>
      <div className="productDescrWrapper" style={{background : back, padding : pad}}>
        <div className="container">
          <div className="tab-header">
            <div
              className={`tab-title ${
                activeTab === "description" ? "active-tab" : ""
              }`}
              onClick={() => setActiveTab("description")}
            >
              Product Description
            </div>
            <div
              className={`tab-title ${
                activeTab === "sellerInfo" ? "active-tab" : ""
              }`}
              onClick={() => setActiveTab("sellerInfo")}
            >
              Seller Info
            </div>
          </div>

          <div className="tab-content">
            <div className="info">INFORMATION</div>
            {activeTab === "description" && (
              <>
              <div className="proDetail">{productDesc.productDesc}</div>
              <div className="fw-bold mt-4">Features :</div>
              {productDesc.features.map((item, index)=>(
                <div key={index} className="proDetail">{item.fet}</div>
              ))}
              </>
              
            )}
            {activeTab === "sellerInfo" && (
              <>
                <div className="proDetail">
                  <div className="fw-bold">Manufacturer :</div>
                  {sellerData.manucature}
                </div>
                <div className="proDetail">
                  <div className="fw-bold">Packer :</div> {sellerData.packer}
                </div>
                <div className="proDetail">
                  <div className="fw-bold">Country :</div> <div className="text-uppercase">{sellerData.country}</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDescription;
