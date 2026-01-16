import React, { useEffect, useState } from "react";
import Header from "../layout/header/header";
import Footer from "../layout/footer/footer";
import PurchaseComp from "../components/Purchase/purchaseComp";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductDescription from "../components/productDescription/productDescription";

function Buy() {
  const [product, setProducts] = useState([]);
  const [curProduct, setCurProduct] = useState();

  let { productID } = useParams();

  useEffect(() => {
    axios.get("http://127.0.0.1:3001/api/products").then((response) => {
      const data = response.data;
      setProducts(data);
    });
  }, []);

  useEffect(() => {
    const current = product.find((item) => {
      const itemTransform = item.title
        .replace(/ /g, "-")
        .replaceAll(".", "")
        .toLowerCase();
      return itemTransform === productID;
    });

    setCurProduct(current);
  }, [product, productID]);
  
  return (
    <>
      <Header />
      {curProduct && <PurchaseComp currentProduct = {curProduct}/>}
      <Footer />
    </>
  );
}

export default Buy;
