import React, { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import vector from "../img/Vector.png";

const Navbar = () => {
  let Links = [
    { name: "وبلاگ", link: "https://app.magreach.ir" },
    { name: "تماس با ما", link: "https://app.magreach.ir" },
    { name: "درباره ما", link: "https://app.magreach.ir" },
  ];
  let [open, setOpen] = useState(false);
  return (
    <div>
      <div className="w-full fixed items-center top-0 left-0 z-[9999]">
        <div className="md:flex items-center justify-between md:bg-[#EDF2FF] bg-[#f7f6fa] py-4 md:px-10 px-7">
          <div>
            <img src={vector} alt="/" />
          </div>
          <div
            onClick={() => setOpen(!open)}
            className="text-xl absolute right-8 top-6 cursor-pointer md:hidden"
          >
            <AiOutlineMenu name={open ? "close" : "menu"}></AiOutlineMenu>
          </div>

          <ul
            className={`md:flex md:items-center md:pb-0 pb-12 absolute md:static md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in ${
              open ? "top-20  " : "top-[-490px] bg-[#EDF2FF]"
            }`}
          >
            {Links.map((link) => (
              <li
                key={link.name}
                className="md:ml-8 text-xl md:my-0 my-7 font-PeydaRegular "
              >
                <a
                  href={link.link}
                  className="text-gray-800 hover:text-gray-400 duration-500"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <a href="https://app.magreach.ir">
              <button className=" text-xl bg-[#EDF2FF] font-PeydaRegular text-gray-800 hover:text-gray-400 duration-500 py-2 px-6 rounded-xl md:ml-8 ">
                ثبت نام | ورود
              </button>
            </a>
          </ul>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
