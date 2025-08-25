import React from 'react'
import assets from '../assets/assets'
import { circInOut, easeInOut, motion } from "framer-motion";
const Contact = () => {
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
    visible: { opacity: 1, y: 0, transition: {ease:easeInOut, duration: 0.8 } },
  };

  return (
    <>
       <motion.div variants={navContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{once:true}} className='flex flex-col gap-10 justify-center items-center max-sm:px-6 sm:px-12 lg:px-24 py-20 xl:px-40'>
        <h1 className='sm:text-5xl text-3xl font-bold text-center  text-black'>What To Automate <br /> Your Business? 
          <span className='sm:text-5xl text-3xl font-bold text-[#F5A720]'> Contact Us</span></h1>
    </motion.div>
    <motion.div variants={navContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{once:true}}
       className=' max-sm:px-6 gap-4 sm:px-12 lg:px-24 py-5 xl:px-40 flex flex-col '>
        <motion.div variants={navItem} className='flex border-1 border-gray-400 gap-2 px-4 py-2 rounded-4xl'>
        <img className='object-cover w-16' src={assets.Email} alt="" />
        <input className='outline-none border-b-1 w-full rounded-sm p-4 font-medium' type="text" placeholder='Email' />
        </motion.div>
        <motion.div variants={navItem} className='p-4 flex flex-col gap-2 border-1 rounded-3xl border-gray-400'>
            <input className='outline-none border-none p-4 font-medium' type="text" placeholder='Enter your Message' />
            <button className='p-2 bg-amber-400 rounded-2xl'>Submit</button>
        </motion.div>
        
    </motion.div>

    </>

 
  )
}

export default Contact