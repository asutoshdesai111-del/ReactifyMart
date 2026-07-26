import React, { useEffect, useState } from "react";
import Header from "../layout/header/header";
import Footer from "../layout/footer/footer";
import ProductsBar from "../components/ProductsBar/ProductsBar";
import ShortCard from "../commonComponents/shortCards/shortCard";
import ProductDetail from "../components/ProductDetails/productDetail";
import ProductDescription from "../components/productDescription/productDescription";
import api from "../api";
import { useParams } from "react-router-dom";

function Product() {
  const [product, setProducts] = useState([]);
  const [curProduct, setCurProduct] = useState();

  let { productID } = useParams();

  useEffect(() => {
    api.get("/api/products").then((response) => {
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
      {curProduct && <ProductDetail pageData={curProduct} />}
      {curProduct && <ProductDescription padding="50px 0" bgColor="#FDD6EF" pageData={curProduct} />}
      <ShortCard title="Get The Best Deals For Headphones" />
      {curProduct && (
        <ProductsBar
          title="Related"
          background="white"
          data={product}
          category={curProduct.category}
        />
      )}
      <Footer />
    </>
  );
}

export default Product;
