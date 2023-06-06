import React, { useEffect, useRef } from "react";
import test from "../img/test13.mp4";
import ReactPlayer from "react-player";

function VideoCom() {
  return (
    <div className="bg-[rgb(43,40,69)] w-full my-5 ls:px-3 ts:px-1 xs:px-8 lx:px-1">
      <div className=" w-4/5 lg:w-3/5 md:w-1/2 md:mx-auto md:py-4 py-6">
        <div className="desktop-player ">
          <ReactPlayer
            url={test}
            controls={true}
            playing={true}
            loop={true}
            height={550}
            width={900}
            // config={{
            //   file: {
            //     attributes: {
            //       poster: chatgpt,
            //     },
            //   },
            // }}
          />
        </div>
        <div className="mobile-player">
          <ReactPlayer
            url={test}
            controls={true}
            playing={true}
            loop={true}
            height={250}
            width={350}
          />
        </div>
      </div>
      <style>
        {`
          @media (max-width: 1024px) {
            .desktop-player {
              display: none;
            }
          }
          @media (max-width: 700px, min-width: 1000px) {
            .desktop-player {
              display: none;
            }
          }
          
          @media (min-width:1025 px) {
            .mobile-player {
              display: none;
            }
          }
        `}
      </style>
    </div>
  );
}

export default VideoCom;
