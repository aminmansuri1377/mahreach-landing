import React, { useEffect, useMemo, useRef, useState } from "react";
import chatgpt from "../img/magreachIconChatGpt.json";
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
    <div className=" lg:h-[700px] md:h-[750] h-[720px]">
      <div className=" grid md:grid-cols-2 ">
        {/* <div ref={targetRef} className="mobile-player h-[1px] bg-black"></div> */}
        <div
          className="md:col-start-2 mt-10 md:mt-24 h-[500px]"
          ref={targetRef}
        >
          {visible && (
            <div>
              <div className="desktop-player lg:ml-[-100px]">
                <Lottie options={defaultOptions} height={450} width={900} />
              </div>
              <div className="mobile-player">
                <Lottie options={defaultOptions} height={300} width={360} />
              </div>
            </div>
          )}
        </div>
        <div className=" mx-5 lg:mx-20 mt-[-200px] lg:mt-[-475px] md:mt-[-450px] md:col-start-1">
          <div className="">
            <p className=" text-[#2B2845] text-2xl lg:text-6xl font-kalamehbold lg:text-end text-center rtl-grid lg:px-10">
              کمپین بگیر و برای تولید محتوا بصورت رایگان از
              <br />
              استفاده کن Chat GPT 4
            </p>
            {/* <div ref={targetRef} className="desktop-player h-[1px]"></div> */}

            {/* <p className=" text-[#2B2845] text-2xl lg:text-5xl font-kalamehbold lg:text-end text-center">
              کمپین بگیر و برای تولید محتوا بصورت رایگان از
              </p>
              <div className=" lg:mt-[-50px] text-center">
              <span className="text-[#2B2845] text-2xl lg:text-5xl font-kalamehbold">
                استفاده کن
                </span>
                <span className=" lg:text-6xl text-[#2B2845] text-2xl mx-2 font-kalamehbold">
                Chat GPT 4
                </span>
              </div> */}
          </div>
          <p className="lg:text-end  text-center py-5 md:px-10 ">
            در وب اپلیکیشن مگ ریچ بدون نیاز به نصب هیچ برنامه مجزایی به صورت
            رایگان و در کمترین زمان به Chat Gpt دسترسی دارید. شما میتونید برای
            تولید محتوا، برنامه‌ریزی و تعیین استراتژی، تحلیل کمپین‌ها، هدفگذاری
            کمپین و... از تمام قابلیت های ChatGpt4 استفاده کنید
          </p>
          <div className=" text-center">
            <a href="https://magreach.ir">
              <button
                className=" mt-6 md:mb-10 lg:mb-6 mb-5 border-2 border-[#2B2845] rounded-full py-1 text-xl lg:text-2xl px-24 md:px-44
          hover:bg-[#2B2845] hover:text-white hover:inner-border-2 inner-border-white duration-500 font-kalamehbold "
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
