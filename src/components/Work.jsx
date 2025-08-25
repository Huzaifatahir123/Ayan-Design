import React from 'react'
import assets from '../assets/assets'
import {motion,easeInOut ,circInOut} from 'framer-motion'

export const Work = () => {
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
    <motion.div
    variants={navContainer}
    initial = 'hidden'
    whileInView='visible'
    viewport={{once:true}}
      className='flex justify-center items-center sm:max:px-4 md:px-18 sm:px-12 lg:px-24 xl:40 py-20  '>
    <h1 className='text-5xl max-sm:text-2xl font-bold text-[#030B2A]'>Our <span className='text-5xl max-sm:text-2xl text-[#F5A720] font-bold'>Work History</span> </h1>
    </motion.div>



    <div className='flex gap-10 max-sm:gap-2 justify-around sm-max:justify-center max-sm:items-center sm:max:px-8 md:px-18 sm:px-12 lg:px-24 xl:40 py-5 '>




        <motion.div
        variants={navContainer}
    initial = 'hidden'
    whileInView='visible'
    viewport={{once:true}}

         className='flex flex-col gap-10 justify-between'>
            <motion.div
            variants={navItem}
            >
                <h1 className='text-2xl font-bold max-sm:text-sm text-[#030B2A]'>Marnus Labuschagne</h1>
                <p className='text-gray-600 max-sm:text-xs text-md '>Sep 2016 to July 2020</p>
            </motion.div>
            <motion.div
            variants={navItem}
            >
                <h1  className='text-2xl font-bold max-sm:text-sm text-[#030B2A]'>David Beckam</h1>
                <p  className='text-gray-600 max-sm:text-xs text-md '>Sep 2020 to July 2023</p>
            </motion.div>
            <motion.div
            variants={navItem}
            >
                <h1  className='text-2xl font-bold max-sm:text-sm text-[#030B2A]'>Kane Williamson</h1>
                <p  className='text-gray-600 max-sm:text-xs text-md '>Sep 2023 to Present</p>
            </motion.div>
        </motion.div>


       <motion.div
       variants={navContainer}
    initial = 'hidden'
    whileInView='visible'
    viewport={{once:true}}
       >
        <img className='h-60 max-sm:h-40' src={assets.workframe} alt="" />
       </motion.div>

 <motion.div
 variants={navContainer}
    initial = 'hidden'
    whileInView='visible'
    viewport={{once:true}}
  className='flex flex-col gap-10 justify-between'>
            <motion.div
            variants={navItem}
            >
                <h1 className='text-2xl font-bold max-sm:text-sm text-[#030B2A]'>Digital Marketing</h1>
                <p className='text-gray-600 max-sm:text-xs '>Sep 2016 to July 2020</p>
            </motion.div>
            <motion.div
            variants={navItem}
            >
                <h1  className='text-2xl font-bold max-sm:text-sm text-[#030B2A]'>Robotic Automation</h1>
                <p  className='text-gray-600 max-sm:text-xs '>Sep 2020 to July 2023</p>
            </motion.div>
            <motion.div
            variants={navItem}>
                <h1  className='text-2xl font-bold max-sm:text-sm text-[#030B2A]'>SMS Marketing</h1>
                <p  className='text-gray-600 max-sm:text-xs '>Sep 2023 to Present</p>
            </motion.div>
        </motion.div>

    </div>

    </>
  )
}
export default Work
