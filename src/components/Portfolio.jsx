import React from 'react'
import assets from '../assets/assets'
import {motion,easeInOut ,circInOut} from 'framer-motion'
const Portfolio = () => {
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
          staggerChildren: 0.3,
          delayChildren: 0.3, 
        },
      },
    };
     const navItem = {
        hidden: { opacity: 0, y: -40 },
        visible: { opacity: 1, y: [-40,20,0], transition: {ease:easeInOut, duration: 0.8 } },
      };
  return (



<div className='flex flex-col gap-5'>
    <motion.div variants={navContainer}
    initial = 'hidden'
    whileInView='visible'
    viewport={{once:true}} 
    className='flex order-1 justify-around items-center max-sm:px-6 sm:px-12 lg:px-24 xl:px-40 pt-40'>
        <motion.h1 variants={navItem} className='text-5xl max-sm:text-3xl font-bold text-[#030B2A]'>Lets have a look at <br /> <span className='text-5xl max-sm:text-2xl text-[#F5A720] font-bold'>Our Portfolio</span></motion.h1>
        <motion.button variants={navItem} className="p-2 rounded-xl font-medium sm:self-start border-gray-500 border-1 sm:hover:bg-[#F5A720] duration-500 ease-in-out cursor-pointer">See All</motion.button>
        
    </motion.div>


    <motion.div variants={navContainer}
    initial = 'hidden'
    whileInView='visible' 
   viewport={{once:true}} className='max-sm:px-6 order-2 max-sm:order-3 sm:px-12 lg:px-24 xl:px-40 py-5 flex flex-wrap justify-center items-center gap-4'>
  <motion.img variants={navItem} src={assets.pizzaimg} className='w-80 sm:hover:scale-105 duration-500 ease-in-out' alt="" />
  <motion.img variants={navItem} src={assets.pizzaimg} className='w-80 sm:hover:scale-105 duration-500 ease-in-out' alt="" />
  <motion.img variants={navItem} src={assets.pizzaimg} className='w-80 sm:hover:scale-105 duration-500 ease-in-out' alt="" />

    </motion.div>
    <motion.div variants={navContainer}
    initial = 'hidden'
    viewport={{once:true}}
    whileInView='visible' className='max-sm:px-6 sm:px-12 order-3 max-sm:order-2 lg:px-24 xl:px-40 py-5 flex justify-center max-sm:gap-1 items-center sm:gap-4 '>
        <motion.a variants={navItem} href="" className='px-4 py-2 max-sm:text-[8px] max-sm:p-1: rounded-3xl border-1 border-gray-600 sm:hover:bg-[#F5A720] max-sm:bg-[#F5A720] duration-500 ease-in-out text-black '>Web Development</motion.a>
        <motion.a variants={navItem} href="" className='px-4 py-2 max-sm:text-[8px] max-sm:p-1:  rounded-3xl border-1 border-gray-600 sm:hover:bg-[#F5A720] max-sm:bg-[#F5A720] duration-500 ease-in-out text-black '>App Development</motion.a>
        <motion.a variants={navItem} href="" className='px-4 py-2 max-sm:text-[8px] max-sm:p-1:  rounded-3xl border-1 border-gray-600 sm:hover:bg-[#F5A720] max-sm:bg-[#F5A720] duration-500 ease-in-out text-black '>UI/UX Development</motion.a>
        <motion.a variants={navItem} href="" className='px-4 py-2 max-sm:text-[8px] max-sm:p-1: max-sm:bg-[#F5A720] max-sm:hidden rounded-3xl border-1 border-gray-600 sm:hover:bg-[#F5A720] duration-500 ease-in-out text-black '>Digital Earning</motion.a>
        <motion.a variants={navItem} href="" className='px-4 py-2 max-sm:text-[8px] max-sm:p-4 rounded-3xl border-1 border-gray-600 sm:hover:bg-[#F5A720] duration-500 ease-in-out max-sm:bg-[#F5A720] text-black '>Seo</motion.a>
    </motion.div>
</div>
  )
}

export default Portfolio