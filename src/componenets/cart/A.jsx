import React from "react";
import magreach1 from "../../img/magreach1.json";
import Lottie from "react-lottie";
import image01 from "../../img/image01.webm";

const A = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: magreach1,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <div
      className="bg-gradient-to-tl from-[#2C2745] via-[#2C2745] to-[#494173] text-white rounded-[75px]
       h-[400px] w-[300px] shadow-lg lg:h-[500px] lg:w-[350px] md:h-[450px] md:w-[300px]
        text-center md:absolute lg:right-80 lg:mt-[-60px] right-0 mt-[-50px] justify-center "
    >
      <div className="h-[250px] w-[250px] md:h-[300px] md:w-[300px] mt-5 mx-auto">
        {/* <Lottie options={defaultOptions} isClickToPauseDisabled /> */}
        {/* <ReactPlayer url={Webm} playing={true} loop={true} /> */}
        <video preload="auto" loop={true} autoPlay={true}>
          <source src={image01} type="video/webm"></source>
        </video>
      </div>
      <h1 className=" font-kalamehbold text-3xl p-2 mt-8">
        مدیریت همزمان کمپین ها
      </h1>
      <h2 className=" font-kalamehregular text-xl p-2">
        کمپین هارو راحت مدیریت کن
      </h2>
    </div>
  );
};

export default A;
