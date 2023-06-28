import React, { useEffect, useMemo, useRef, useState } from "react";
import chatgpt from "../img/magreachIconChatGpt.json";
import chatText from "../img/chatGptText.png";

import Lottie from "react-lottie";

function ChatGpt() {
  const [visible, setVisible] = useState(false);
  const targetRef = useRef(null);
  const callbackFunction1 = (entries) => {
    const [entry] = entries;
    setVisible(entry.isIntersecting);
  };
  const options = useMemo(() => {
    return {
      root: null,
      threshold: 0,
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(callbackFunction1, options);
    const currentTarget = targetRef.current;
    if (currentTarget) observer.observe(currentTarget);
    return () => {
      if (currentTarget) observer.unobserve(currentTarget);
    };
  }, [targetRef, options]);
  const defaultOptions = {
    loop: false,
    autoplay: true,

    animationData: chatgpt,

    rendererSettings: {
      preserveAspectRatio: "1",
    },
  };
  return (
    <div className=" ">
      <div className=" md:flex mb-16 mt-0 md:mt-36">
        {/* <div ref={targetRef} className="mobile-player h-[1px] bg-black"></div> */}
        <div className=" order-2 " ref={targetRef}>
          {visible && (
            <div>
              <div className="desktop-player ">
                <Lottie options={defaultOptions} height={450} width={900} />
              </div>
              <div className="mobile-player">
                <Lottie options={defaultOptions} height={300} width={360} />
              </div>
            </div>
          )}
        </div>
        <div className=" mx-5 ">
          <img src={chatText} alt="/" className=" flex mx-auto" />

          <p className="lg:text-end md:px-5 lg:px-24 font-PeydaMedium text-center py-5 md:mt-5">
            در وب اپلیکیشن مگ ریچ بدون نیاز به نصب هیچ برنامه مجزایی به صورت
            رایگان و در کمترین زمان به Chat Gpt دسترسی دارید. شما میتونید برای
            تولید محتوا، برنامه‌ریزی و تعیین استراتژی، تحلیل کمپین‌ها، هدفگذاری
            کمپین و... از تمام قابلیت های <br />
            استفاده کنید<span>ChatGpt4</span>
          </p>
          <div className=" text-center">
            <a href="https://app.magreach.ir">
              <button
                className=" mt-6 md:mb-10 lg:mb-6 mb-5 border-2 border-[#2B2845] rounded-full py-3 text-base lg:text-2xl px-24 md:px-56
          hover:bg-[#2B2845] hover:text-white duration-500 font-PeydaBold "
              >
                ورود به وب اپلیکیشن{" "}
              </button>
            </a>
          </div>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 1024px) {
            .desktop-player {
              display: none;
            }
          }
          
          @media (min-width: 1025px) {
            .mobile-player {
              display: none;
            }
          }
        `}
      </style>
    </div>
  );
}

export default ChatGpt;
