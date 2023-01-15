import React from "react";
import magreach4 from "../../img/magreach4.json";
import Lottie from "react-lottie";
import image04 from "../../img/image04.webm";

const C = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: magreach4,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <div
      className="bg-gradient-to-tl from-[#2C2745] via-[#2C2745] to-[#494173] text-white rounded-[75px]
       h-[400px] w-[300px] shadow-lg lg:h-[500px] lg:w-[350px] md:h-[450px] md:w-[300px]
        text-center md:absolute lg:right-80 lg:mt-[-60px] right-0 mt-0"
    >
      <div className="h-[250px] w-[250px] md:h-[300px] md:w-[300px]">
        {/* <Lottie options={defaultOptions} isClickToPauseDisabled /> */}
        <video preload="auto" loop={true} autoPlay={true}>
          <source src={image04} type="video/webm"></source>
        </video>
      </div>
      <h1 className=" font-kalamehbold text-3xl p-2 mt-8">لیست تبلیغات</h1>
      <h2 className=" font-kalamehregular text-xl p-2">
        تبلیغات برندهارو تو مشتت بگیر
      </h2>
    </div>
  );
};

export default C;
