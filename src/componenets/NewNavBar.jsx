import React, { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import vector from "../img/Vector.png";
import Layer_1 from "../img/Layer_1.png";

const NewNavBar = ({ data, accountId }) => {
  return (
    <div>
      <div className=" desktop-player w-full fixed items-center top-0 left-0 z-[9999]">
        <div className="flex items-center justify-between md:bg-[#EDF2FF] bg-[#f7f6fa] py-4 md:px-10 px-7">
          <div>
            <img src={vector} alt="/" />
          </div>
          <div className=" flex gap-4">
            <div className="">
              {data ? (
                <h1 className="mt-1 font-kalamehbold">
                  عزیز به مگریچ خوش آمدی {data.name}
                </h1>
              ) : (
                <h1 className=" mt-1 font-kalamehbold">به مگریچ خوش آمدی</h1>
              )}
            </div>
            <div>
              {data ? (
                <img
                  src={data.avatar && data.avatar.value}
                  alt="avatar"
                  className="mx-auto rounded-full h-8 w-8"
                />
              ) : (
                <img className="h-8" src={Layer_1} alt="//" />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mobile-player w-full fixed items-center top-0 left-0 z-[9999]">
        <div className=" items-center md:bg-[#EDF2FF] bg-[#f7f6fa] py-4 justify-center flex ">
          <div className="">
            <div className=" text-center justify-center mx-auto flex my-2 mb-[-8px]">
              {data ? (
                <img
                  src={data.avatar && data.avatar.value}
                  alt="avatar"
                  className="mx-auto rounded-full border-[1px] border-gray-700 h-8 w-8"
                />
              ) : (
                <img className="h-8" src={Layer_1} alt="//" />
              )}
            </div>
            <div className=" border-[1px] border-gray-700 rounded-full px-24 py-2">
              {data ? (
                <h1 className="mt-1 font-kalamehbold">
                  عزیز به مگریچ خوش آمدی {data.name}
                </h1>
              ) : (
                <h1 className=" mt-1 font-kalamehbold">به مگریچ خوش آمدی</h1>
              )}
            </div>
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
};
export default NewNavBar;
