import React from "react";
import Hero from "../component/Hero";
import Header from "../component/Header";
import Banner from "../component/Banner";
import WhyUs from "../component/WhyUs";
import CoffeeBanner from "../component/CoffeeBanner";
import Customer from "../component/Customer";
import NewsLetter from "../component/NewsLetter";

const Home = () => {
  return (
    
    <div>
      <Hero/>
      <Header/>
      <Banner/>
      <WhyUs/>
      <CoffeeBanner/>
      <Customer />
      <NewsLetter />

    </div>
  );
};

export default Home;
