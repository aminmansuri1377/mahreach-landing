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
        <div className=" lg:scale-110 lg:ml-32">
          <Lottie options={defaultOptions} isClickToPauseDisabled />
        </div>
      </div>
      <div className=" justify-center m-auto text-center md:pr-16 ">
        <div className="mt-6 md:text-right text-center ">
          <h1 className="text-black text-xl lg:text-[34px] font-PeydaBold lg:mt-[-100px]">
            <span className="text-[#2B2845] text-3xl lg:text-[52px] md:p-4 font-PeydaBlack">
              مگ ریچ{" "}
            </span>
            | مدیریت کمپین های تبلیغاتی
          </h1>
          <p className="md:text-right text-center md:my-10 px-6 lg:px-2 pb-6 pt-2 font-PeydaMedium lg:w-[625px] text-base lg:text-[24px] leading-9">
            ما تجربه‌ای شگفت‌انگیز در مدیریت کمپین های تبلیغاتی برای شما فراهم
            میکنیم
          </p>
          <a href="https://app.magreach.ir" className=" text-center">
            <button
              className="lg:w-[620px] w-[350px] mx-auto border-2 border-[#2B2845] rounded-full py-4 justify-center text-sm md:text-xl lg:text-2xl
          hover:bg-[#2B2845] hover:text-white duration-500 font-PeydaBold "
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
