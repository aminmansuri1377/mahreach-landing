import React, { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import vector from "../img/Vector.png";
import Layer_1 from "../img/Layer_1.png";

const NewNavBar = () => {
  return (
    <div>
      <div className="w-full fixed items-center top-0 left-0 z-[9999]">
        <div className="flex items-center justify-between md:bg-[#EDF2FF] bg-[#f7f6fa] py-4 md:px-10 px-7">
          <div>
            <img src={vector} alt="/" />
          </div>
          <div className=" flex gap-4">
            <h1 className=" mt-1 font-kalamehbold">به مگریچ خوش آمدی</h1>
            <div>
              <img className="h-8" src={Layer_1} alt="//" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default NewNavBar;
