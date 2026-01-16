import React, { useEffect, useState } from "react";
import Header from "../layout/header/header";
import Footer from "../layout/footer/footer";
import SalesCardBar from "../components/salesCardBar/salesCardBar";
import Banner from "../components/topBanner/banner";
import Category from "../components/categoryBar/category";
import ProductsBar from "../components/ProductsBar/ProductsBar";
import Brands from "../components/brands/brands";
import TopRated from "../components/topRated/topRated";
import ShortCard from "../commonComponents/shortCards/shortCard";
import axios from "axios";

function Home() {
  const [product, setProduct] = useState([]);
  useEffect(() => {
    axios.get("http://127.0.0.1:3001/api/products").then((response) => {
      const data = response.data;
      setProduct(data);
    });
  }, []);

  return (
    <>
      <Header />
      <Banner />
      <SalesCardBar />
      <Category />
      <ProductsBar
        title="New Arrivals"
        background="#FDD6EF"
        data={product}
        category="Fashion"
      />
      <Brands title="Shop By Brand" />
      <ProductsBar
        title="Popular Category"
        background="#FFD7C0"
        data={product}
        category="Mobiles"
      />
      <TopRated title="Top Rated Produts" data={product}  category="Mobiles"/>
      <ProductsBar
        title="Flash Sale"
        background="#FFFFFF"
        data={product}
        category="Electronics"
      />
      <ShortCard title="Get The Best Deals For Headphones" />
      <Footer />
    </>
  );
}

export default Home;
