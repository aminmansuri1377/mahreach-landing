import React, { useEffect, useState } from "react";
import Navbar from "./componenets/Navbar";
import Hero from "./componenets/Hero";
import About from "./componenets/About";
import Structure from "./componenets/Structure";
import Cards from "./componenets/Cards";
import Costumer from "./componenets/Costumer";
import Faq from "./componenets/Faq";
import Footer from "./componenets/Footer";
import ChatGpt from "./componenets/ChatGpt";
import NewNavBar from "./componenets/NewNavBar";
import VideoCom from "./componenets/VideoCom";

function App() {
  const searchParams = new URLSearchParams(document.location.search);
  const accountId = searchParams.get("accountId");

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/${accountId}`
      ); // Replace with your API endpoint
      const jsonData = await response.json();
      jsonData && jsonData.status && setData(jsonData.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  return (
    <div id="root">
      {/* <Navbar /> */}
      <NewNavBar />
      <Hero data={data} accountId={accountId} />
      {/* <VideoCom /> */}
      <ChatGpt />
      {/* <About /> */}
      <Structure />
      <Cards />
      {/* <Costumer /> */}
      {/* <Faq /> */}
      <Footer />
    </div>
  );
}

export default App;
