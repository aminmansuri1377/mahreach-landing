import React from "react";
import A from "./cart/A";
import B from "./cart/B";
import C from "./cart/C";
import D from "./cart/D";

const Structure = (props) => {
  return (
    <div className="bg-Vector6 md:bg-Vector2 bg-cover bg-no-repeat pt-8 pb-20 text-center justify-center">
      <div className="">
        <div className="px-8 ls:py-5 xs:py-8 md:p-0 ls:pl-10 xs:pl-14">
          <A />
        </div>
        <div className="px-8 ls:py-5 xs:py-8 md:p-0 ls:pl-10 xs:pl-14">
          <B />
        </div>
      </div>
      <div className="text-white text-center justify-center m-auto p-16 md:p-32">
        <h1 className="text-4xl font-kalamehbold">تقویم محتوا</h1>
        <h2 className=" text-2xl font-kalamehregular">
          خودتو برای همه رویدادها اماده کن
        </h2>
      </div>

      <div>
        <div className="">
          <div className="px-8 ls:py-5 xs:py-8 md:p-0 ls:pl-10 xs:pl-14">
            <C />
          </div>
          <div className="px-8 ls:py-5 xs:py-8 md:p-0 ls:pl-10 xs:pl-14">
            <D />
          </div>
        </div>

        <div className=" text-center m-auto">
          <div className="text-white text-center p-10 m-auto">
            <h1 className=" font-kalamehbold">نرخ دهی انواع کمپین ها</h1>
            <h2 className=" font-kalamehbold">قیمت هرنوع کمپین رو مشخص کن</h2>
          </div>
          <button
            className="l text-center border-2 border-white rounded-full px-20 py-2 md:px-32 md:py-4 lg:px-96 lg:py-5 mx-auto justify-center
          text-xl text-white font-kalamehbold  hover:bg-white hover:text-[#2B2845] hover:inner-border-2 inner-border-[#2B2845] duration-500"
          >
            ورود به اپلیکیشن
          </button>
        </div>
      </div>

      {/* <div>
          <img src={Vector2} alt="/"/>

        </div> */}
    </div>
  );
};

export default Structure;
