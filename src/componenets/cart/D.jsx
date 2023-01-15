import React from "react";
import magreach3 from "../../img/magreach3.json";
import Lottie from "react-lottie";
import image03 from "../../img/image03.webm";

const D = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: magreach3,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  return (
    <div
      className="bg-gradient-to-tl from-[#2C2745] via-[#2C2745] to-[#494173] text-white rounded-[75px]
       h-[400px] w-[300px] shadow-lg lg:h-[500px] lg:w-[350px] md:h-[450px] md:w-[300px]
        text-center lg:ml-80 md:ml-10 lg:mt-[60px] "
    >
      <div className="h-[250px] w-[250px] md:h-[300px] md:w-[350px]">
        {/* <Lottie options={defaultOptions} isClickToPauseDisabled /> */}
        <video preload="auto" loop={true} autoPlay={true}>
          <source src={image03} type="video/webm"></source>
        </video>
      </div>
      <h1 className=" font-kalamehbold text-3xl p-2 mt-10">دریافت پول مطمئن</h1>
      <h2 className=" font-kalamehregular text-xl p-2">
        دیگه نگران دریافت پولت نیستی
      </h2>
    </div>
  );
};

export default D;
