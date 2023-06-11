import { useEffect, useRef, useState, useMemo } from "react";
import Icon1 from "../img/Icon1.json";
import Icon2 from "../img/Icon2.json";
import Icon3 from "../img/Icon3.json";
import chatgpticon from "../img/chatgpticon.json";
import Lottie from "react-lottie";

const Cards = (props) => {
  const [visible1, setVisible1] = useState(false);
  const targetRef1 = useRef(null);
  const callbackFunction1 = (entries) => {
    const [entry] = entries;
    setVisible1(entry.isIntersecting);
  };
  const options1 = useMemo(() => {
    return {
      root: null,
      threshold: 0.5,
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(callbackFunction1, options1);
    const currentTarget1 = targetRef1.current;
    if (currentTarget1) observer.observe(currentTarget1);
    return () => {
      if (currentTarget1) observer.unobserve(currentTarget1);
    };
  }, [targetRef1, options1]);

  const [visible2, setVisible2] = useState(false);
  const targetRef2 = useRef(null);
  const callbackFunction2 = (entries) => {
    const [entry] = entries;
    setVisible2(entry.isIntersecting);
  };
  const options2 = useMemo(() => {
    return {
      root: null,
      threshold: 0.5,
    };
  }, []);
  useEffect(() => {
    const observer2 = new IntersectionObserver(callbackFunction2, options2);
    const currentTarget2 = targetRef2.current;
    if (currentTarget2) observer2.observe(currentTarget2);
    return () => {
      if (currentTarget2) observer2.unobserve(currentTarget2);
    };
  }, [targetRef2, options2]);
  const [visible3, setVisible3] = useState(false);
  const targetRef3 = useRef(null);
  const callbackFunction3 = (entries) => {
    const [entry] = entries;
    setVisible3(entry.isIntersecting);
  };
  const options3 = useMemo(() => {
    return {
      root: null,
      threshold: 0.5,
    };
  }, []);
  useEffect(() => {
    const observer3 = new IntersectionObserver(callbackFunction3, options3);
    const currentTarget3 = targetRef2.current;
    if (currentTarget3) observer3.observe(currentTarget3);
    return () => {
      if (currentTarget3) observer3.unobserve(currentTarget3);
    };
  }, [targetRef3, options3]);

  const [visible4, setVisible4] = useState(false);
  const targetRef4 = useRef(null);
  const callbackFunction4 = (entries) => {
    const [entry] = entries;
    setVisible4(entry.isIntersecting);
  };
  const options4 = useMemo(() => {
    return {
      root: null,
      threshold: 0.5,
    };
  }, []);
  useEffect(() => {
    const observer4 = new IntersectionObserver(callbackFunction4, options4);
    const currentTarget4 = targetRef4.current;
    if (currentTarget4) observer4.observe(currentTarget4);
    return () => {
      if (currentTarget4) observer4.unobserve(currentTarget4);
    };
  }, [targetRef4, options4]);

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
    <div className=" w-full py-[3rem] px-4 bg-white">
      <div>
        <h1 className="text-center text-3xl text-bold p-8 font-PeydaBlack">
          چرا مگریچ؟
        </h1>
      </div>
      <div className="max-w-[1240px] mx-auto grid md:grid-cols-4 gap-5">
        <div className="bg-white w-full flex flex-col rounded-lg hover:scale-105 duration-300">
          <div
            className="bg-[#EEF3FF] rounded-full text-center mx-auto w-[163px] h-[163px] my-8"
            ref={targetRef1}
          >
            {visible1 && (
              <Lottie options={defaultOptions3} height={150} width={150} />
            )}
          </div>
          <div className=" text-center">
            <h1 className="text-2xl font-bold font-PeydaBold">برنامه ریزی</h1>
            <p className="text-center font-PeydaMedium my-6">
              با استفاده از تقویم محتوی، می‌توانید کمپین‌های خود را به بهترین
              شکل ممکن برنامه‌ریزی کرده و از بهترین زمان ممکن برای اجرای آن‌ها
              استفاده کنید
            </p>
          </div>
        </div>
        <div className="bg-white w-full flex flex-col rounded-lg hover:scale-105 duration-300 ">
          <div
            className="bg-[#EEF3FF] rounded-full text-center mx-auto p-2 w-[163px] h-[163px] my-8"
            ref={targetRef2}
          >
            {visible2 && (
              <div className="mt-1 ml-1">
                <Lottie options={defaultOptions2} height={140} width={140} />
              </div>
            )}
          </div>
          <div className=" text-center">
            <h1 className="text-2xl font-bold font-PeydaBold">
              صرفه جویی در زمان
            </h1>
            <p className="text-center font-PeydaMedium my-6">
              با استفاده از پلتفرم ما، می‌توانید بدون ایجاد تأخیر و با صرف
              کمترین زمان ممکن کمپین تبلیغاتی خود را، راه اندازی کنید
            </p>
          </div>
        </div>
        <div className="bg-white w-full flex flex-col rounded-lg hover:scale-105 duration-300">
          <div
            className="bg-[#EEF3FF] rounded-full text-center mx-auto w-[163px] h-[163px]  my-8 p-2 xs:p-0"
            ref={targetRef3}
          >
            {visible2 && (
              <div className="md:mt-3 mt-5">
                <Lottie options={defaultOptions4} height={120} width={120} />
              </div>
            )}
          </div>
          <div className=" text-center">
            <h1 className="text-2xl font-bold font-PeydaBold">
              قابلیت هوش مصنوعی{" "}
            </h1>
            <p className="text-center font-PeydaMedium my-6">
              دسترسی آسان و سریع و تعامل با ربات Chat Gpt در تمام جنبه های
              مدیریت کمپین ها به شما کمک میکند و هیچ یک از سوالات شما را بی پاسخ
              نخواهد گذاشت.
            </p>
          </div>
        </div>
        <div className="bg-white w-full flex flex-col rounded-lg hover:scale-105 duration-300">
          <div
            className="bg-[#EEF3FF] rounded-full text-center mx-auto p-2 w-[163px] h-[163px] my-8"
            ref={targetRef4}
          >
            {visible4 && (
              <Lottie options={defaultOptions1} height={150} width={150} />
            )}
          </div>

          <div className=" text-center">
            <h1 className="text-2xl font-bold font-PeydaBold">امنیت بالا</h1>
            <p className="text-center font-PeydaMedium my-6">
              ما برای حفظ اطلاعات شما از تکنولوژی امنیتی پیشرفته استفاده می‌کنیم
              تا هرگونه دسترسی غیرمجاز به اطلاعات شما جلوگیری شود
            </p>
          </div>
        </div>
      </div>
      <div className=" text-center">
        <a href="https://magreach.ir">
          <button
            className=" mt-6 md:mb-10 lg:mb-6 mb-5 border-2 border-[#2B2845] rounded-full py-3 text-base lg:text-xl px-24 md:px-48
          hover:bg-[#2B2845] hover:text-white hover:inner-border-2 inner-border-white duration-500 font-PeydaBold "
          >
            ورود به وب اپلیکیشن{" "}
          </button>
        </a>
      </div>
    </div>
  );
};

export default Cards;
