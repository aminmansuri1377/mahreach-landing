import { useEffect, useRef, useState, useMemo } from "react";
import Icon1 from "../img/Icon1.json";
import Icon2 from "../img/Icon2.json";
import Icon3 from "../img/Icon3.json";
import chatgpticon from "../img/chatgpticon.json";
import Lottie from "react-lottie";

const Cards = (props) => {
  const [visible, setVisible] = useState(false);
  const targetRef = useRef(null);
  const callbackFunction = (entries) => {
    const [entry] = entries;
    setVisible(entry.isIntersecting);
  };
  const options = useMemo(() => {
    return {
      root: null,
      threshold: 0.5,
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(callbackFunction, options);
    const currentTarget = targetRef.current;
    if (currentTarget) observer.observe(currentTarget);
    return () => {
      if (currentTarget) observer.unobserve(currentTarget);
    };
  }, [targetRef, options]);

  const defaultOptions1 = {
    loop: false,
    autoplay: true,

    animationData: Icon1,

    rendererSettings: {
      preserveAspectRatio: "1",
    },
  };
  const defaultOptions2 = {
    loop: false,
    autoplay: true,
    animationData: Icon2,
    rendererSettings: {
      preserveAspectRatio: "2",
    },
  };
  const defaultOptions3 = {
    loop: false,
    autoplay: true,
    animationData: Icon3,

    rendererSettings: {
      preserveAspectRatio: "3",
    },
  };
  const defaultOptions4 = {
    loop: false,
    autoplay: true,
    animationData: chatgpticon,

    rendererSettings: {
      preserveAspectRatio: "4",
    },
  };

  return (
    <div className=" w-full py-[3rem] px-4 bg-white" ref={targetRef}>
      <div>
        <h1 className="text-center text-3xl text-bold p-8 font-kalamehblack">
          چرا مگریچ؟
        </h1>
      </div>
      <div className="max-w-[1240px] mx-auto grid md:grid-cols-4 gap-5">
        <div className="bg-white w-full flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
          <div className="bg-[#EEF3FF] rounded-full text-center m-auto p-2 w-[163px] h-[163px] xs:p-0">
            {visible && (
              <Lottie options={defaultOptions3} height={150} width={150} />
            )}
          </div>

          <h1 className="text-2xl font-bold text-center py-8 font-kalamehbold">
            برنامه ریزی
          </h1>
          <p className="text-center font-kalamehregular">
            با استفاده از تقویم محتوی، می‌توانید کمپین‌های خود را به بهترین شکل
            ممکن برنامه‌ریزی کرده و از بهترین زمان ممکن برای اجرای آن‌ها استفاده
            کنید
          </p>
        </div>
        <div className="bg-white w-full flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300 ">
          <div className="bg-[#EEF3FF] rounded-full text-center m-auto p-2 w-[163px] h-[163px]">
            {visible && (
              <Lottie options={defaultOptions2} height={150} width={150} />
            )}
          </div>
          <h1 className="text-2xl font-bold text-center py-8 font-kalamehbold">
            صرفه جویی در زمان
          </h1>
          <p className="text-center font-kalamehregular">
            با استفاده از پلتفرم ما، می‌توانید بدون ایجاد تأخیر و با صرف کمترین
            زمان ممکن کمپین تبلیغاتی خود را، راه اندازی کنید
          </p>
        </div>
        <div className="bg-white w-full flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
          <div className="bg-[#EEF3FF] rounded-full text-center m-auto p-2 w-[163px] h-[163px] xs:p-0">
            {visible && (
              <Lottie options={defaultOptions4} height={150} width={150} />
            )}
          </div>

          <h1 className="text-2xl font-bold text-center py-8 font-kalamehbold">
            قابلیت هوش مصنوعی{" "}
          </h1>
          <p className="text-center font-kalamehregular">
            دسترسی آسان و سریع و تعامل با ربات Chat Gpt در تمام جنبه های مدیریت
            کمپین ها به شما کمک میکند و هیچ یک از سوالات شما را بی پاسخ نخواهد
            گذاشت.
          </p>
        </div>
        <div className="bg-white w-full flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
          <div className="bg-[#EEF3FF] rounded-full text-center m-auto p-2 w-[163px] h-[163px]">
            {visible && (
              <Lottie options={defaultOptions1} height={150} width={150} />
            )}
          </div>

          <h1 className="text-2xl font-bold text-center py-8 font-kalamehbold">
            امنیت بالا
          </h1>
          <p className="text-center font-kalamehregular">
            ما برای حفظ اطلاعات شما از تکنولوژی امنیتی پیشرفته استفاده می‌کنیم
            تا هرگونه دسترسی غیرمجاز به اطلاعات شما جلوگیری شود
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cards;
