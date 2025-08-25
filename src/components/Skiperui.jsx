import React from 'react'
import { backInOut, circInOut, easeInOut, motion, spring,useScroll, useTransform } from "framer-motion";
const Skiperui = () => {
  const {scrollYProgress} = useScroll();
  const opacity = useTransform(scrollYProgress,[0,0.5],[0,1]);
  const y = useTransform(scrollYProgress,[0,0.5],[100,0]);
  return (
    
                           <motion.div
                           style={{
                            opacity,
                            y,
                            height:"100vh",
                            display:"flex",
                            justifyContent:"center",
                            alignItems:"center",
                            fontSize:"2rem"

                           }}
                            className=''>box</motion.div>

  )
}

export default Skiperui