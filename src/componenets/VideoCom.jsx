import React, { useEffect, useRef } from "react";
import test from "../img/test13.mp4";
import thumbnail from "../img/thumbnail.jpg";
import ReactPlayer from "react-player";

function VideoCom() {
  return (
    <div className="bg-[rgb(43,40,69)] w-full my-5 mt-10">
      <div className=" w-11/12 lg:w-3/5 md:w-1/2 flex justify-center md:py-4 py-6 mx-auto">
        <div className="desktop-player">
          <ReactPlayer
            url={test}
            controls={true}
            playing={true}
            loop={true}
            height={550}
            width={900}
            config={{
              file: {
                attributes: {
                  poster: thumbnail,
                },
              },
            }}
          />
        </div>
        <div className="mobile-player my-10">
          <ReactPlayer
            url={test}
            controls={true}
            playing={true}
            loop={true}
            height={250}
            width="100%"
            config={{
              file: {
                attributes: {
                  poster: thumbnail,
                },
              },
            }}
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
