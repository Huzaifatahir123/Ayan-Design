import React, { useState } from "react";
import assets from "../assets/assets";
import { circInOut, easeInOut, motion } from "framer-motion";

const Navbar = () => {
  const [side, setsidebar] = useState(false);
  const navContainer = {
    hidden: { opacity: 0,y:-50 },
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

  // Each nav item variant
  const navItem = {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: [-40,20,0], transition: {ease:easeInOut, duration: 0.8 } },
  };

  return (
    <motion.div
      
      className="flex max-sm:justify-between justify-center items-center max-sm:px-6 py-4 sm:px-12 lg:px-24 xl:px-40 overflow-hidden "
    >
      <motion.img className="max-sm:w-12 sm:hidden " src={assets.logo} alt="" />

      <motion.div
      variants={navContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{once:true}}
        className={`flex sm:flex-row max-sm:flex-col  max-sm:h-full
        max-sm:bg-[#030B2A] ${
          side ? "max-sm:w-60 " : "max-sm:w-0 max-sm:px-0 overflow-hidden"
        } sm:rounded-4xl px-4  sm:px-12 md:px-12 sm:gap-2 md:gap-1 sm:h-16  max-sm:fixed justify-center  items-center  max-sm:gap-1 max-sm:top-0 max-sm:right-0 max-sm:bottom-0   bg-[#030B2A]`}
      >
        <motion.img
        variants={navItem}
      
          src={assets.close}
          onClick={() => {
            setsidebar(false);
          }}
          className="sm:hidden w-6 text-white"
        />
        <motion.a
        variants={navItem}
          className=" decoration-0 text-white  flex justify-center items-center px-2 py-2 lg:px-4 lg:py-4 rounded-4xl    hover:bg-[#F5A720]"
          href=""
        >
          Home
        </motion.a>
        <motion.a 
        variants={navItem}
          className=" decoration-0 text-white  flex justify-center items-center px-4 py-4 rounded-4xl    hover:bg-[#F5A720]"
          href=""
        >
          Services
        </motion.a>
        <motion.a
        variants={navItem}
          className=" decoration-0 text-white flex justify-center items-center px-4 py-4 rounded-4xl    hover:bg-[#F5A720]"
          href=""
        >
          Portfolio
        </motion.a>
        <motion.img className="w-16 max-sm:hidden" src={assets.logo} alt="" />
        <motion.a
        variants={navItem}
          className=" decoration-0 text-white flex justify-center items-center px-4 py-4 rounded-4xl    hover:bg-[#F5A720]"
          href=""
        >
          Approach
        </motion.a>
        <motion.a
        variants={navItem}
          className=" decoration-0 text-white flex justify-center items-center px-4 py-4 rounded-4xl    hover:bg-[#F5A720]"
          href=""
        >
          AboutUs
        </motion.a>
        <motion.a
        variants={navItem}
          className=" decoration-0 text-white flex justify-center items-center px-4 py-4 sm:rounded-4xl    sm:hover:bg-[#F5A720]"
          href=""
        >
          ContactUS
        </motion.a>
      </motion.div>
      <motion.img

        onClick={() => {
          setsidebar(true);
        }}
        className="w-12 sm:hidden"
        src={assets.menu}
        alt=""
      />
    </motion.div>
  );
};

export default Navbar;
