import React from "react";
import Lottie from "react-lottie";
import header from "../img/header.json";
import sampleAvatar from "../img/sample-avatar.png";

const Hero = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: header,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
      optimize: true,
    },
  };

  return (
    <div className="text-black text-sm text- grid md:grid-cols-2 mt-24">
      <div>
        <div>
          <Lottie options={defaultOptions} isClickToPauseDisabled />
        </div>
      </div>
      <div className=" justify-center m-auto text-center ">
        <div className="mt-6 text-right">
          <h1 className="text-black text-2xl lg:text-[32px] font-kalamehbold lg:mt-[-100px]">
            <span className="text-[#2B2845] text-4xl lg:text-[50px] md:p-4 font-kalamehblack">
              مگ ریچ{" "}
            </span>
            | مدیریت کمپین های تبلیغاتی
          </h1>
          <p className="text-right md:mt-8 px-6 pb-4 pt-2 font-kalamehregular lg:w-[500px] lg:text-[24px] leading-8">
            ما تجربه‌ای شگفت‌انگیز در مدیریت کمپین های تبلیغاتی برای شما فراهم
            میکنیم
          </p>
          <a href="https://magreach.ir">
            <button
              className="lg:w-[450px] w-[300px] mx-auto border-2 border-[#2B2845] rounded-full py-1 justify-center text-xl lg:text-2xl
          hover:bg-[#2B2845] hover:text-white hover:inner-border-2 inner-border-white duration-500 font-kalamehbold "
            >
              ورود به وب اپلیکیشن{" "}
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
