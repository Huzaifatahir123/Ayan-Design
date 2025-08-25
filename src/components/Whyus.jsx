import React from "react";
import assets from "../assets/assets";
import {motion,easeInOut ,circInOut} from 'framer-motion'
const Whyus = () => {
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
          staggerChildren: 0.1,
          delayChildren: 0.3, 
        },
      },
    };
     const navItem = {
        hidden: { opacity: 0, y: -40 },
        visible: { opacity: 1, y: [-40,20,0], transition: {ease:easeInOut, duration: 0.8 } },
      };
  return (
    <>
      <div className="flex justify-center items-center bg-gray-100 max-sm:px-6 sm:px-12 lg:px-24 xl:px-40 py-20">
        <motion.div
        variants={navContainer}
    initial = 'hidden'
    whileInView='visible'
    viewport={{once:true}}
        >
          <img className="w-120 max-sm:hidden" src={assets.businessman} alt="" />
        </motion.div>

        <motion.div
        variants={navContainer}
    initial = 'hidden'
    whileInView='visible' 
    viewport={{once:true}}
         className="flex flex-col gap-8 justify-between items-center">

          <h1
           className="text-5xl max-sm:text-3xl font-bold text-[#030B2A]">Why <span className="text-5xl max-sm:text-4xl text-[#F5A720] font-bold">Work With Us?</span> </h1>
          <p className="text-zinc-700 text-md max-sm:text-center">The CRM software from us provides a platform for managing leads <br /> sales, marketing, and more. Web Development. <br /> Want to start a website?</p>
          <motion.div
          variants={navContainer}
    initial = 'hidden'
    whileInView='visible'
    viewport={{once:true}}
           className="flex max-sm:gap-20 gap-60 items-center ">

            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-bold text-black" >70+</h1>
              <p>Clients Satisfied</p>
            </div>
            
            <div>
              <h1 className="text-3xl font-bold text-black">500+</h1>
              <p>Project Completed</p>
            </div>
          </motion.div>

           <button className="p-4 rounded-2xl font-medium sm:self-start border-gray-500 border-1 sm:hover:bg-[#F5A720] duration-500 ease-in-out cursor-pointer">Contact Us</button>
        </motion.div>
        
      </div>
    </>
  );
};

export default Whyus;
