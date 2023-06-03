import React from "react";
import Lottie from "react-lottie";
import header from "../img/header.json";
import ReactPlayer from "react-player";
import { Player, ControlBar } from "video-react";
import sampleAvatar from "../img/sample-avatar.png";

const Hero = ({ data, accountId }) => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: header,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
      optimize: true,
    },
    segments: [[0, 30]],
  };

  return (
    <div className="text-black text-sm text- grid md:grid-cols-2 mt-24">
      <div>
        {accountId ? (
          <div className="hidden md:block">
            <Lottie options={defaultOptions} isClickToPauseDisabled />
          </div>
        ) : (
          <div>
            <Lottie options={defaultOptions} isClickToPauseDisabled />{" "}
          </div>
        )}
      </div>
      <div className=" justify-center m-auto text-center ">
        {data && (
          <img
            src={data.avatar ? data.avatar.value : sampleAvatar}
            alt="avatar"
            width={80}
            className="mx-auto"
          />
        )}
        <div className="mt-6">
          {data ? (
            <h1 className="text-black text-2xl lg:text-[38px] font-kalamehbold">
              عزیز به مگریچ خوش آمدی {data.name}
            </h1>
          ) : (
            <h1 className="text-black text-2xl lg:text-[38px] font-kalamehbold">
              <span className="text-[#2B2845] text-4xl lg:text-[56px] md:p-4 font-kalamehblack">
                مگ ریچ{" "}
              </span>
              | مدیریت کمپین های تبلیغاتی
            </h1>
          )}
          <p className="text-center px-6 pb-4 pt-2 font-kalamehregular lg:w-[500px] lg:text-[24px] leading-8">
            ما تجربه‌ای شگفت‌انگیز در مدیریت کمپین های تبلیغاتی برای شما فراهم
            میکنیم
          </p>
          <a href="https://magreach.ir">
            <button
              className="lg:w-[350px] w-[300px] mx-auto border-2 border-[#2B2845] rounded-full py-4 justify-center text-xl lg:text-2xl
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
