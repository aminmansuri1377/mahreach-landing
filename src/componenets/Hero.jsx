import React from "react";
import Lottie from "react-lottie";
import header from "../img/header.json";
import Header from "../img/Header.webm";
import ReactPlayer from "react-player";
import { Player, ControlBar } from "video-react";

const Hero = (props) => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: header,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div className="text-black text-sm text- grid md:grid-cols-2">
      <div className=" mt-20">
        {/* <Lottie options={defaultOptions} isClickToPauseDisabled /> */}
        {/* <ReactPlayer url={Header} loop={true} playing={true} /> */}

        <video
          preload="auto"
          loop={true}
          autoPlay={true}
          className="figure-img img-fluid rounded img-thumbnail"
        >
          <source src={Header} type="video/webm"></source>
        </video>
      </div>
      <div className=" justify-center m-auto text-center ">
        <h1 className="text-black text-2xl lg:text-[38px] font-kalamehbold">
          <span className="text-[#2B2845] text-4xl lg:text-[56px] md:p-4 font-kalamehblack">
            مگ ریچ{" "}
          </span>
          | مدیریت کمپین های تبلیغاتی
        </h1>
        <p className="text-center p-6 font-kalamehregular lg:w-[500px] lg:text-[24px] leading-8">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
          استفاده از طراحان گرافیک است
        </p>
        <button
          className="lg:w-[350px] w-[300px] mx-auto border-2 border-[#2B2845] rounded-full py-4 justify-center text-xl lg:text-2xl
        hover:bg-[#2B2845] hover:text-white hover:inner-border-2 inner-border-white duration-500 font-kalamehbold "
        >
          ورود به اپلیکیشن
        </button>
      </div>
    </div>
  );
};

export default Hero;
