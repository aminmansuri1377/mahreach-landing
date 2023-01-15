import React from "react";
import magreach1 from "../../img/magreach1.json";
import magreach2 from "../../img/magreach2.json";
import image02 from "../../img/image02.webm";

import Lottie from "react-lottie";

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
       h-[400px] w-[300px] shadow-lg lg:h-[500px] lg:w-[350px] md:h-[450px] md:w-[300px]
    text-center lg:ml-80 lg:mt-[60px] "
    >
      <div className="h-[250px] w-[250px] md:h-[350px] md:w-[350px]">
        <Lottie options={defaultOptions} isClickToPauseDisabled />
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
