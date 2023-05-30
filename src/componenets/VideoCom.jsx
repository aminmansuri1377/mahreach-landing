import React from "react";
import { DefaultPlayer as Video } from "react-html5video";
// import image01 from "../img/image01.webm";

function VideoCom() {
  return (
    <div className="bg-[#2B2845] w-full my-5">
      <div className=" w-3/4 lg:w-2/5 mx-auto lg:py-10">
        <Video autoPlay muted loop>
          {/* <source src={image01} type="video/webm" /> */}
        </Video>
      </div>
    </div>
  );
}

export default VideoCom;
