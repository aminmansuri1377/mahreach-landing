import { useEffect, useRef, useState, useMemo } from "react";

import Vector1 from "../img/Vector01.png";
import Vector2 from "../img/Vector02.png";
import Vector3 from "../img/Vector03.png";
import Vector4 from "../img/Vector04.png";
import chatgpticon from "../img/chatgpticon.json";
import Lottie from "react-lottie";

const Cards = (props) => {
  return (
    <div className=" w-full py-[3rem] px-4 bg-white">
      <div>
        <h1 className="text-center text-3xl text-bold p-8 font-PeydaBlack">
          چرا مگریچ؟
        </h1>
      </div>
      <div className="max-w-[1240px] mx-auto grid md:grid-cols-4 gap-5 md:gap-24">
        <div className="bg-white w-full flex flex-col rounded-lg hover:scale-105 duration-300 my-20 md:my-0">
          <div className="bg-[#EEF3FF] rounded-full text-center mx-auto px-10 py-10 mb-10">
            <img src={Vector4} alt="4" />
          </div>
          <div className=" text-center">
            <h1 className="text-2xl font-bold font-PeydaBold">برنامه ریزی</h1>
            <p className="text-center font-PeydaMedium my-6 px-5 md:px-0 text-[18px]">
              با استفاده از تقویم محتوی، می‌توانید کمپین‌های خود را به بهترین
              شکل ممکن برنامه‌ریزی کرده و از بهترین زمان ممکن برای اجرای آن‌ها
              استفاده کنید
            </p>
          </div>
        </div>
        <div className="bg-white w-full flex flex-col rounded-lg hover:scale-105 duration-300 mb-20 md:my-0">
          <div className="bg-[#EEF3FF] rounded-full text-center mx-auto px-8 py-8 mb-10">
            <img src={Vector3} alt="4" />
          </div>
          <div className=" text-center">
            <h1 className="text-2xl font-bold font-PeydaBold">
              صرفه جویی در زمان
            </h1>
            <p className="text-center font-PeydaMedium my-6 px-5 md:px-0 text-[18px]">
              با استفاده از پلتفرم ما، می‌توانید بدون ایجاد تأخیر و با صرف
              کمترین زمان ممکن کمپین تبلیغاتی خود را، راه اندازی کنید
            </p>
          </div>
        </div>
        <div className="bg-white w-full flex flex-col rounded-lg hover:scale-105 duration-300 mb-20 md:my-0">
          <div className="bg-[#EEF3FF] rounded-full text-center mx-auto px-9 py-10 mb-10">
            <img src={Vector2} alt="4" />
          </div>
          <div className=" text-center">
            <h1 className="text-2xl font-bold font-PeydaBold">
              قابلیت هوش مصنوعی{" "}
            </h1>
            <p
              className="text-center font-PeydaMedium my-6 px-5 md:px-0 text-[18px]"
              dir="rtl"
            >
              دسترسی آسان و سریع و تعامل با ربات <span>Chat Gpt</span> در تمام
              جنبه های مدیریت کمپین ها به شما کمک میکند و هیچ یک از سوالات شما
              را بی پاسخ نخواهد گذاشت.
            </p>
          </div>
        </div>
        <div className="bg-white w-full flex flex-col rounded-lg hover:scale-105 duration-300 mb-5">
          <div className="bg-[#EEF3FF] rounded-full text-center mx-auto px-10 py-8 mb-10">
            <img src={Vector1} alt="4" />
          </div>

          <div className=" text-center">
            <h1 className="text-2xl font-bold font-PeydaBold">امنیت بالا</h1>
            <p className="text-center font-PeydaMedium my-6 px-5 md:px-0 text-[18px]">
              ما برای حفظ اطلاعات شما از تکنولوژی امنیتی پیشرفته استفاده می‌کنیم
              تا هرگونه دسترسی غیرمجاز به اطلاعات شما جلوگیری شود
            </p>
          </div>
        </div>
      </div>
      <div className=" text-center">
        <a href="https://app.magreach.ir">
          <button
            className=" mt-6 md:mb-10 lg:mb-6 mb-5 border-2 border-[#2B2845] rounded-full py-4 lg:my-28 text-base lg:text-2xl px-24 md:px-48
          hover:bg-[#2B2845] hover:text-white duration-500 font-PeydaBold "
          >
            ورود به وب اپلیکیشن{" "}
          </button>
        </a>
      </div>
    </div>
  );
};

export default Cards;
