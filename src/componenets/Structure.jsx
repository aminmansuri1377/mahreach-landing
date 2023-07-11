import React from "react";
import A from "./cart/A";
import B from "./cart/B";
import C from "./cart/C";
import D from "./cart/D";

const Structure = (props) => {
  return (
    <div className="bg-Vector6 md:bg-Vector2 bg-cover bg-no-repeat pt-8 pb-20 text-center">
      <div className=" xl:gap-5">
        <div className=" ls:py-5 xs:py-8">
          <A />
        </div>
        <div className=" ls:py-5 xs:py-8 ">
          <B />
        </div>
      </div>
      <div className="text-white text-center justify-center m-auto py-16 px-10 md:p-32 lg:my-20">
        <h1 className="text-4xl font-PeydaBold my-4">تقویم محتوا</h1>
        <h2 className=" text-2xl font-PeydaRegular">
          خودتو برای همه رویدادها اماده کن
        </h2>
      </div>

      <div className=" xl:gap-5">
        <div className="">
          <div className=" ls:py-5 xs:py-8 ">
            <C />
          </div>
          <div className=" ls:py-5 xs:py-8 ">
            <D />
          </div>
        </div>

        <div className=" text-center m-auto lg:mt-16 xl:mb-10">
          <div className="text-white text-center py-10 px-2 m-auto">
            <h1 className=" font-PeydaBold text-3xl my-5">
              نرخ دهی انواع کمپین ها
            </h1>
            <h2 className=" font-PeydaRegular text-2xl ">
              قیمت هرنوع کمپین رو مشخص کن
            </h2>
          </div>
        </div>
      </div>

      {/* <div>
          <img src={Vector2} alt="/"/>

        </div> */}
    </div>
  );
};

export default Structure;
