import React from "react";
import Navbar from "./componenets/Navbar";
import Hero from "./componenets/Hero";
import About from "./componenets/About";
import Structure from "./componenets/Structure";
import Cards from "./componenets/Cards";
import Costumer from "./componenets/Costumer";
import Faq from "./componenets/Faq";
import Footer from "./componenets/Footer";



function App() {

  return (
    <div id='root'>
      <Navbar />
      <Hero />
      <About />
      <Structure />
      <Cards />
      <Costumer />
      <Faq />
      <Footer />
      
    </div>
  );
}

export default App;
