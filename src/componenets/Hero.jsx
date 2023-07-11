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
    <div className="text-black mt-24 md:flex md:justify-evenly md:w-11/12">
      <div>
        <div className="md:w-4/5 md:scale-125 2xl:scale-100 mx-auto md:my-10">
          <Lottie options={defaultOptions} isClickToPauseDisabled />
        </div>
      </div>
      <div className="md:m-auto text-center md:w-4/6">
        <div className="mt-6 text-center ">
          <h1 className="text-black text-xl lg:text-[34px] 2xl:text-[28px] font-PeydaBold ">
            <span className="text-[#2B2845] text-2xl lg:text-[54px] 2xl:text-[36px] font-PeydaBlack md:text-right">
              مگ ریچ{" "}
            </span>
            | مدیریت کمپین های تبلیغاتی
          </h1>
          <p className="md:text-right text-center md:my-10 md:pr-9 px-6 md:px-0 pb-6 pt-2 font-PeydaMedium text-base lg:text-[22px] leading-7 md:w-full">
            ما تجربه‌ای شگفت‌انگیز در مدیریت کمپین های تبلیغاتی برای شما فراهم
            میکنیم
          </p>
          <a
            href="https://app.magreach.ir"
            className=" text-center md:text-right"
          >
            <button
              className="mx-auto md:w-11/12 w-4/5 border-2 border-[#2B2845] rounded-full py-4 justify-center text-sm md:text-xl lg:text-2xl
          hover:bg-[#2B2845] hover:text-white duration-500 font-PeydaBold"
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
