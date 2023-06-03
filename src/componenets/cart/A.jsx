import React, { useEffect, useRef, useState } from "react";
import magreach1 from "../../img/magreach-image1.json";
import Lottie from "react-lottie";
// import image011 from "../../img/image011.mp4";
// import image01 from "../../img/image01.webm";
import ReactPlayer from "react-player";
import { DefaultPlayer as Video } from "react-html5video";
import "@dotlottie/player-component";

const A = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: magreach1,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
      optimize: true,
    },
    segments: [[0, 30]],
  };

  return (
    <div
      className="bg-gradient-to-tl from-[#2C2745] via-[#2C2745] to-[#494173] text-white rounded-[75px]
        shadow-lg text-center md:absolute lg:right-80 py-5 lg:mt-[-60px] right-0 mt-[-50px] justify-center md:px-8 w-3/4 lg:w-1/4 mx-auto lg:mx-0 md:w-2/5 md:mx-5"
    >
      <div className="">
        <div className=" py-6">
          <Lottie
            options={defaultOptions}
            isClickToPauseDisabled
            height={200}
            width={300}
          />
        </div>
        <div>
          {/* <Video autoPlay loop controls={false} muted playsinline>
            <source src={image01} type="video/webm" />
          </Video> */}
          {/* <ReactPlayer
            url={image01}
            controls={false}
            playing={true}
            muted={true}
            loop={true}
            height={300}
            width={300}
          /> */}
        </div>
        {/* <video preload="auto" loop={true} autoPlay={true}>
          <source src={image01} type="video/webm"></source>
        </video> */}
      </div>
      <h1 className=" font-kalamehbold text-2xl p-2 mt-8">
        مدیریت همزمان کمپین ها
      </h1>
      <h2 className=" font-kalamehregular text-xl p-2">
        کمپین هارو راحت مدیریت کن
      </h2>
    </div>
  );
};

export default A;
