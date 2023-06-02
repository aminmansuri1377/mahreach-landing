import React, { useEffect, useRef } from "react";
import test from "../img/test13.mp4";
import ReactPlayer from "react-player";
import RetPlayer from "react-player";
import chatgpt from "../img/chatgpt.png";

function VideoCom() {
  return (
    <div className="bg-[#2B2845] w-full my-5">
      <div className=" w-3/4 lg:w-2/5 mx-auto md:py-10 py-12">
        <div className="desktop-player">
          <ReactPlayer
            url={test}
            controls={true}
            playing={true}
            loop={true}
            height={400}
            width={650}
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
            height={200}
            width={280}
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
          
          @media (min-width: 1025px) {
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
