import React from 'react'
import assets from '../assets/assets'
import bgimage from '../assets/57e2221906d547fa2080873389d5cdb526033110.jpg'
import {motion,circInOut,easeInOut} from 'framer-motion'
const Service = () => {
  const navContainer = {
    hidden: { opacity: 0,y:50 },
    visible: {
      opacity: 1,
      y:0,

      transition: {
        duration:0.6,
        ease:circInOut,
        staggerChildren: 0.3, // delay between children
        delayChildren: 0.3, // initial delay before first child
      },
    },
  };

  // Each nav item variant
  const navItem = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: [-50,20,0], 
      transition: {ease:easeInOut, duration: 0.8 },
 
      
     },
  };





  return (
    <motion.div
    
     className='bg-gray-900 bg-cover '>
      <motion.div
      variants={navContainer}
      initial = 'hidden'
      whileInView='visible'
viewport={{once:true,amount:"all"}}
       className='flex justify-evenly items-center gap-4 flex-wrap sm:max:px-4 md:px-18 sm:px-12 lg:px-24 xl:40 py-20' >
            <motion.h1
            variants={navItem}
             className='max-sm:text-2xl sm:text-5xl text-white font-bold'>Our <span className='sm:text-5xl max-sm:text-2xl text-[#F5A720]'>Services</span></motion.h1>
            <motion.p
            variants={navItem}
             className='text-white text-left max-sm:text-center'>The CRM software from us provides a platform for managing <br /> leads, sales, marketing, and more. Web Development. Want to <br /> start a website?</motion.p>
    </motion.div>

         
       

    <motion.div
          variants={navContainer}
          initial = 'hidden'
          whileInView="visible"
          viewport={{once:true}}
      className='flex flex-wrap justify-center items-center gap-8 sm:max:px-4 md:px-18 sm:px-12 py-10 lg:px-24 xl:40 '>
        <motion.div
        variants={navItem} 
         className='bg-white/10 flex flex-col gap-4 justify-center items-center px-4 py-4 backdrop-blur-[2px] border rounded-2xl sm:hover:bg-[#030B2A] sm:hover:scale-105 duration-500 ease-in-out border-white/10'>
                   <h1 className='text-xl text-white'>App Development</h1>
                   <div className='w-full h-0.5  bg-white '></div>
                   <img className='object-cover w-60' src={assets.rectangle} alt="" />
         </motion.div>
        <motion.div 
        variants={navItem}
        className='bg-white/10 flex flex-col gap-4 justify-center items-center px-4 py-4 backdrop-blur-[2px] border rounded-2xl sm:hover:bg-[#030B2A] sm:hover:scale-105 duration-500 ease-in-out border-white/10'>
                   <h1 className='text-xl text-white'>Web Development</h1>
                   <div className='w-full h-0.5  bg-white '></div>
                   <img className='object-cover w-60' src={assets.sercomponent} alt="" />
         </motion.div>
        <motion.div
        variants={navItem} 
        className='bg-white/10 flex flex-col gap-4 justify-center items-center px-4 py-4 backdrop-blur-[2px] border rounded-2xl sm:hover:bg-[#030B2A] sm:hover:scale-105 duration-500 ease-in-out border-white/10'>
                   <h1 className='text-xl text-white'>Marketing</h1>
                   <div className='w-full h-0.5  bg-white '></div>
                   <img className='object-cover w-60' src={assets.rectangle} alt="" />
         </motion.div>
    </motion.div>
    </motion.div>
  
  )
}

export default Service