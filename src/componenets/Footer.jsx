import React from "react";
import Vector3 from "../img/Vector3.png";
import Vector4 from "../img/Vector4.png";
import phonn from "../img/phonn.png";
import maill from "../img/maill.png";
import telee from "../img/telee.png";
import { FaGlobe, FaInstagram, FaTelegram } from "react-icons/fa";
import { ImLocation } from "react-icons/im";
import { BsFillTelephoneFill } from "react-icons/bs";
import { FiMail } from "react-icons/fi";

const Footer = (props) => {
  let Links = [
    { name: "وبلاگ", link: "/" },
    { name: "تماس با ما", link: "/" },
    { name: "درباره ما", link: "/" },
    { name: "سوالات متداول", link: "/" },
  ];
  return (
    <div className="bg-[#2C2745] ">
      <div className="m-auto p-4">
        <img className="p-2 pt-8 m-auto" src={Vector3} alt="/" />
        <img className="p-4 m-auto" src={Vector4} alt="/" />
      </div>
      <div className=" w-4/5 mx-auto px-10 h-[0.3px] bg-[#FFFFFF]"></div>
      <h1
        className=" text-[#FFFFFF] text-lg font-PeydaMedium text-start mx-12 md:mx-48 my-5 opacity-75"
        dir="rtl"
      >
        درباره ما
      </h1>
      <p
        className=" text-[#FFFFFF] text-sm md:text-lg font-PeydaRegular text-justify mx-10 md:mx-48 pb-16 opacity-75"
        dir="rtl"
      >
        پلتفرم آنلاین مگ ریچ با عنوان مدیریت کمپین های تبلیغاتی برای
        اینفلوئنسرها، فعالیت می کند. با ارائه خدمات مدیریت کمپین تبلیغاتی، به
        شما کمک می کنیم تا بهترین نتیجه را در بازاریابی و فروش خود داشته باشید.
        هدف ما از ارائه این خدمات، بهبود نتایج تبلیغاتی شرکت‌ها و کسب و کارها به
        کمک مطرح ترین اینفلوئنسرها در بازار است
      </p>
      {/* <div className=" flex py-10 justify-between lg:mx-96 mx-10 ">
        <img className=" scale-50" src={telee} alt="/" />
        <img className=" scale-50" src={phonn} alt="/" />
        <img className=" scale-50" src={maill} alt="/" />
      </div>
      <h1 className="text-[#FFFFFF] text-[10px] py-10 font-PeydaThin text-center ">
        © 1402 - تمامی حقوق برای مگ ریچ محفوظ است
      </h1> */}
      {/* <div className="md:flex text-center gap-2 items-center justify-center p-2 text-white">
        <div className="flex text-center gap-2 items-center justify-center p-2 font-PeydaRegular">
          <h1>میدان هروی، خیابان موسوی، کوچه فرید</h1>
          <ImLocation size={20} />
        </div>
        <div className="flex text-center gap-2 items-center justify-center p-2 font-PeydaRegular">
          <BsFillTelephoneFill />
          <h1>021-77689545</h1>
        </div>
      </div>
      <div className="flex justify-center gap-8 text-white p-4">
        <FaGlobe size={30} />
        <FaInstagram size={30} />
        <FaTelegram size={30} />
        <FiMail size={30} />
      </div>
      <div className="flex text-center gap-2 items-center justify-center p-2">
        {Links.map((link) => (
          <li
            key={link.name}
            className="md:text-lg text-sm font-PeydaRegular pb-5"
          >
            <a
              href={link.link}
              className="text-white hover:text-gray-200 duration-500"
            >
              {link.name}
            </a>
          </li>
        ))}
      </div> */}
    </div>
  );
};

export default Footer;
