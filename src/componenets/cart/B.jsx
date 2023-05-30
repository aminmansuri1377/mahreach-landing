import React from "react";
import magreach1 from "../../img/magreach1.json";
import magreach2 from "../../img/magreach2.json";
import image022 from "../../img/image022.mp4";
import image02 from "../../img/image02.webm";
import imagea2 from "../../img/4.apng";
import ReactPlayer from "react-player";
import { DefaultPlayer as Video } from "react-html5video";
import ApngComponent from "react-apng";

import Lottie from "react-lottie";
import { Autoplay } from "swiper";

const B = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: magreach2,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <div
      className="bg-gradient-to-tl from-[#2C2745] via-[#2C2745] to-[#494173] text-white rounded-[75px]
      md:px-8 w-3/4 lg:w-1/4 mx-auto lg:mx-0 md:w-2/5 md:mx-5 shadow-lg py-5
    text-center lg:ml-80 lg:mt-[60px] "
    >
      <div>
        {/* <Video autoPlay loop controls={false} muted playsinline>
          <source src={image02} type="video/webm" />
        </Video> */}
        <ApngComponent src={imagea2} Autoplay={true} autoPlayLoop />
        {/* <ReactPlayer
          url={imagea2}
          playing={true}
          muted={true}
          loop={true}
          height={300}
          width={300}
        /> */}

        {/* <Lottie options={defaultOptions} isClickToPauseDisabled /> */}
        {/* <video preload="auto" loop={true} autoPlay={true}>
          <source src={image02} type="video/webm"></source>
        </video> */}
      </div>
      <h1 className="pt-8 font-kalamehbold text-3xl p-2">یادآور کمپین ها</h1>
      <h2 className=" font-kalamehregular text-xl p-2">دیگه هیچی یادت نمیره</h2>
    </div>
  );
};

export default B;
