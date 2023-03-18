import React, { useState } from "react";
import { AiOutlineArrowUp } from "react-icons/ai";

const Faq = (props) => {
  return (
    <div>
      <div className="grid lg:grid-cols-2">
        <div className="lg:py-16 ls:px-8 xs:px-12 py-5 md:px-20">
          <div className=" relative w-[300px] md:w-[600px] overflow-hidden">
            <input
              type="checkbox"
              className=" peer absolute top-0 inset-x-0 w-full h-12 cursor-pointer opacity-0 z-10  "
            />
            <div className="bg-white border-[1px] border-gray-200 rounded-[25px] h-12 w-full pl-5 flex items-center ">
              <h1 className=" font-kalamehbold mx-auto text-base md:text-lg">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم؟
              </h1>
            </div>
            <div className=" absolute top-3 left-3 transition-transform duration-500 rotate-180 peer-checked:rotate-0">
              <AiOutlineArrowUp />
            </div>
            <div className="overflow-hidden rounded-[25px] inner-border-[1px] border-gray-100 transition-all duration-500 max-h-0 peer-checked:max-h-40 ">
              <div className="p-4">
                <p className=" font-kalamehregular mx-auto text-right text-base">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                  استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی
                  تکنولوژی
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:py-16 ls:px-8 xs:px-12 py-5 md:px-20">
          <div className=" relative w-[300px] md:w-[600px] overflow-hidden">
            <input
              type="checkbox"
              className=" peer absolute top-0 inset-x-0 w-full h-12 cursor-pointer opacity-0 z-10 "
            />
            <div className="bg-white border-[1px] border-gray-200 rounded-[25px] h-12 w-full pl-5 flex items-center">
              <h1 className=" font-kalamehbold mx-auto text-base md:text-lg">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم؟
              </h1>
            </div>
            <div className=" absolute top-3 left-3 transition-transform duration-500 rotate-180 peer-checked:rotate-0">
              <AiOutlineArrowUp />
            </div>
            <div className="overflow-hidden rounded-[25px] inner-border-[1px] border-gray-200 transition-all duration-500 max-h-0 peer-checked:max-h-40 ">
              <div className="p-4">
                <p className=" font-kalamehregular mx-auto text-base text-right">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                  استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی
                  تکنولوژی
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="md:py-16 ls:px-8 xs:px-12 py-5 md:mt-[-75px] md:px-20">
          <div className=" relative w-[300px] md:w-[600px] overflow-hidden">
            <input
              type="checkbox"
              className=" peer absolute top-0 inset-x-0 w-full h-12 cursor-pointer opacity-0 z-10 "
            />
            <div className="bg-white border-[1px] border-gray-200 rounded-[25px] h-12 w-full pl-5 flex items-center">
              <h1 className=" font-kalamehbold mx-auto text-base md:text-lg">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم؟
              </h1>
            </div>
            <div className=" absolute top-3 left-3 transition-transform duration-500 rotate-180 peer-checked:rotate-0">
              <AiOutlineArrowUp />
            </div>
            <div className="overflow-hidden rounded-[25px] inner-border-[1px] border-gray-200 transition-all duration-500 max-h-0 peer-checked:max-h-40 ">
              <div className="p-4">
                <p className=" font-kalamehregular mx-auto text-base text-right">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                  استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی
                  تکنولوژی
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:py-16 py-5 ls:px-8 xs:px-auto md:mt-[-75px] md:px-20">
          <div className=" relative w-[300px] md:w-[600px] overflow-hidden">
            <input
              type="checkbox"
              className=" peer absolute top-0 inset-x-0 w-full h-12 cursor-pointer opacity-0 z-10 "
            />
            <div className="bg-white border-[1px] border-gray-200 rounded-[25px] h-12 w-full pl-5 flex items-center">
              <h1 className=" font-kalamehbold mx-auto text-base md:text-lg">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم؟
              </h1>
            </div>
            <div className=" absolute top-3 left-3 transition-transform duration-500 rotate-180 peer-checked:rotate-0">
              <AiOutlineArrowUp />
            </div>
            <div className="overflow-hidden rounded-[25px] inner-border-[1px] border-gray-200 transition-all duration-500 max-h-0 peer-checked:max-h-40 ">
              <div className="p-4">
                <p className=" font-kalamehregular mx-auto text-base text-right	">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                  استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و
                  مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی
                  تکنولوژی
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
