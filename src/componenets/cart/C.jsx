import React from "react";
import magreach4 from "../../img/magreach-image4.json";
import Lottie from "react-lottie";
// import image04 from "../../img/image04.webm";
import ReactPlayer from "react-player";
import { DefaultPlayer as Video } from "react-html5video";

const C = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: magreach4,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
      optimize: true,
    },
    segments: [[0, 30]],
  };
  return (
    <div
      className="bg-gradient-to-tl from-[#2C2745] via-[#2C2745] to-[#494173] text-white rounded-[75px]
      md:px-8 w-3/4 lg:w-1/4 mx-auto lg:mx-0 md:w-2/5 md:mx-5 shadow-lg py-5
        text-center md:absolute lg:right-80 lg:mt-[-60px] right-0 mt-0"
    >
      <div>
        <Lottie
          options={defaultOptions}
          isClickToPauseDisabled
          height={250}
          width={250}
        />
        {/* <Video autoPlay loop controls={false} muted playsinline>
          <source src={image04} type="video/webm" />
        </Video> */}
        {/* <ReactPlayer
          url={image04}
          playing={true}
          muted={true}
          loop={true}
          height={300}
          width={300}
        /> */}

        {/* <video preload="auto" loop={true} autoPlay={true}>
          <source src={image04} type="video/webm"></source>
        </video> */}
      </div>
      <h1 className=" font-kalamehbold text-3xl p-2 mt-8">لیست تبلیغات</h1>
      <h2 className=" font-kalamehregular text-xl p-2">
        تبلیغات برندهارو تو مشتت بگیر
      </h2>
    </div>
  );
};

export default C;
