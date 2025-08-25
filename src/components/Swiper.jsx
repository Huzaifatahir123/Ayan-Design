import React from 'react'
import { circInOut, easeInOut, motion } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import {Navigation,Pagination,EffectFade} from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import assets from '../assets/assets';
import bgimage from '../assets/57e2221906d547fa2080873389d5cdb526033110.jpg'
const swiper = () => {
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
   <div
   className='bg-cover'
    style={{backgroundImage:`url(${bgimage})`}}
   >
      <motion.div       variants={navContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{once:true}} className='flex flex-col gap-10 justify-center items-center max-sm:px-6 sm:px-12 lg:px-24 py-20 xl:px-40'>
    <motion.h1 variants={navItem} className='text-5xl max-sm:text-3xl font-bold text-center  text-white'>Testimonials That <br />
Speak to <span className='text-5xl max-sm:text-3xl font-bold text-[#F5A720]'>My Results</span></motion.h1>
    <motion.p variants={navItem}  className='text-lg text-gray-200 text-center'>See what my clients say about my automation services and how <br /> it transformed their business.</motion.p>
    </motion.div>


    <motion.div       variants={navContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{once:true}} className='flex  justify-center items-center max-sm:px-6 sm:px-12 lg:px-24 py-5 xl:px-80'>
 <Swiper        modules={[ Pagination]}
       
          pagination={{ clickable: true }}
          spaceBetween={0}
          slidesPerView={1}>
      <SwiperSlide >
        <img src={assets.Component9} alt="" />
      </SwiperSlide>
      <SwiperSlide>
        <img src={assets.Component9} alt="" />
      </SwiperSlide>
      <SwiperSlide>
        <img src={assets.Component9} alt="" />
      </SwiperSlide>
      
    </Swiper>

    </motion.div>
    
   
   
   </div>
 
  )
}

export default swiper