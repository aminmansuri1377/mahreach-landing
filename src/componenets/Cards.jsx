import React from "react";
import Icon1 from "../img/Icon1.json";
import Icon2 from "../img/Icon2.json";
import Icon3 from "../img/Icon3.json";
import Lottie from "react-lottie";

const Cards = (props) => {
  const defaultOptions1 = {
    loop: true,
    autoplay: true,

    animationData: Icon1,

    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  const defaultOptions2 = {
    loop: true,
    autoplay: true,
    animationData: Icon2,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  const defaultOptions3 = {
    loop: true,
    autoplay: true,
    animationData: Icon3,

    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div className=" w-full py-[3rem] px-4 bg-white">
      <div>
        <h1 className="text-center text-3xl text-bold p-8 font-kalamehblack">
          چرا مگریچ؟
        </h1>
      </div>
      <div className="max-w-[1240px] mx-auto grid md:grid-cols-3 gap-8">
        <div className="bg-white w-full flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
          <div className="bg-[#EEF3FF] rounded-full text-center m-auto p-2">
            <Lottie options={defaultOptions3} height={150} width={150} />
          </div>

          <h1 className="text-2xl font-bold text-center py-8 font-kalamehbold">
            برنامه ریزی
          </h1>
          <p className="text-center font-kalamehregular">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی
          </p>
        </div>
        <div className="bg-white w-full flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
          <div className="bg-[#EEF3FF] rounded-full text-center m-auto p-2">
            <Lottie options={defaultOptions2} height={150} width={150} />
          </div>
          <h1 className="text-2xl font-bold text-center py-8 font-kalamehbold">
            صرفه جویی در زمان
          </h1>
          <p className="text-center font-kalamehregular">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی
          </p>
        </div>
        <div className="bg-white w-full flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-300">
          <div className="bg-[#EEF3FF] rounded-full text-center m-auto p-2">
            <Lottie options={defaultOptions1} height={150} width={150} />
          </div>

          <h1 className="text-2xl font-bold text-center py-8 font-kalamehbold">
            امنیت بالا
          </h1>
          <p className="text-center font-kalamehregular">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cards;
