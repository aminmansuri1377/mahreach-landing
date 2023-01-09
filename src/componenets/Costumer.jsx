import React from "react";
import { Dummy } from "./Dummy";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import Avatar from "../img/Avatar.png";

const Costumer = (orops) => {
  return (
    <div className="text-center p-10 bg-gradient-to-b from-[#EEF3FF] to-white">
      <div className="text-center text-3xl text-bold p-4 font-kalamehregular">
        <h1>مشتریان ما چه میگویند</h1>
      </div>
      <div>
        <Swiper
          navigation={true}
          modules={[Navigation]}
          className="mySwiper font-kalamehthin text-lg"
        >
          <SwiperSlide>
            <p className="px-16 py-8">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی
            </p>
            <div>
              <img
                src={Avatar}
                alt="/"
                className="w-[50px] text-center justify-center mx-auto py-1"
              />
            </div>
            <h3>میلاد کریمی</h3>
          </SwiperSlide>
          <SwiperSlide>
            {" "}
            <p className="px-16 py-8">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی
            </p>
            <div>
              <img
                src={Avatar}
                alt="/"
                className="w-[50px] text-center justify-center mx-auto py-1"
              />
            </div>
            <h3>حامد میلادی</h3>
          </SwiperSlide>
          <SwiperSlide>
            <p className="px-16 py-8">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی
            </p>
            <div>
              <img
                src={Avatar}
                alt="/"
                className="w-[50px] text-center justify-center mx-auto py-1"
              />
            </div>
            <h3>میلاد حامدی</h3>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );

  // const slideLeft = () => {
  //     var slider = document.getElementById('slider');
  //     slider.scrollLeft = slider.scrollLeft - 1600;
  // };
  // const slideRight = () => {
  //     var slider = document.getElementById('slider');
  //     slider.scrollLeft = slider.scrollLeft + 1600;
  // };

  // return (
  //     <div className="text-center m-auto">
  //         <div className="text-center text-3xl text-bold p-4">
  //             <h1>مشتریان ما چه میگویند</h1>
  //         </div>
  //         <div className="flex">
  //         <MdChevronLeft onClick={slideLeft} size={40} />
  //         <div id='slider' className=" relative flex items-center text-center m-auto p-8 gap-8
  //          w-full h-full overflow-x-scroll scroll whitespace-nowrap scroll-smooth scrollbar-hide">

  //             {Dummy.map((item) => (
  //                 <div>
  //                     <p>{item.text}</p>
  //                     <h1>{item.name}</h1>
  //                 </div>
  //             ))}

  //         </div>
  //         <MdChevronRight onClick={slideRight} size={40} />
  //         </div>
  //     </div>

  // );
};

export default Costumer;
