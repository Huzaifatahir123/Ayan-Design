import React from "react";
import assets from "../assets/assets";
import {
  anticipate,
  backInOut,
  circInOut,
  easeInOut,
  motion,
} from "framer-motion";
const Hero = () => {
    const navContainer = {
      hidden: { 
        opacity: 0,
        y:50 },
      visible: {
        opacity: 1,
        y:0,
        transition: {
          duration:0.5,
          ease:circInOut,
          staggerChildren: 0.1, // delay between children
          delayChildren: 0.3, // initial delay before first child
        },
      },
    };
      const navItem = {
        hidden: { opacity: 0, y: -40 },
        visible: { opacity: 1, y: [-40,20,0], transition: {ease:easeInOut, duration: 0.8 } },
      };
  return (
    <>
      <motion.div
       variants={navContainer}
      initial="hidden"
      animate="visible"
       className="flex flex-col justify-center items-center gap-1 max-sm:px-6 py-1 sm:px-12 lg:px-24 xl:px-40">
        <motion.h1
         variants={navItem}
          className="text-xl px-4 py-2 rounded-4xl text-gray-700 border border-gray-500 "
        >
          Haseeb Pro
        </motion.h1>

        <motion.h1
         variants={navItem}
          className="text-6xl max-sm:text-3xl text-center text-[#030B2A] font-bold"
        >
          Lets Get Things <br />{" "}
          <motion.span
          variants={navItem}
          className="text-6xl max-sm:text-3xl text-[#F5A720]">
            Automated{" "}
          </motion.span>
          With Us{" "}
        </motion.h1>
      </motion.div>

      <motion.div
      variants={navContainer}
      initial="hidden"
      animate="visible"
       className="flex flex-col px-4 sm:px-12 lg:px-24 xl:px-40 py-4 gap-2 items-center justify-center">
        <motion.h1
           variants={navItem}
          className="text-3xl "
        >
          Top Rated
        </motion.h1>
        <motion.p
        variants={navItem}
          className="text-md text-center text-gray-500"
        >
          Fiver/Upwork
        </motion.p>
        <motion.p
        variants={navItem}
          className="
         text-md text-center text-gray-500"
        >
          BOTS’ Exceptional Automationensure our Business’s success.Highly
          Recommended
        </motion.p>
        <motion.img
          variants={navItem}
          src={assets.heropic}
          alt=""
        />
      </motion.div>
    </>
  );
};

export default Hero;
