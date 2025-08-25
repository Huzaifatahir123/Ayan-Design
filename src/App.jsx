import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Service from './components/Service'
import Work from './components/Work'
import Whyus from './components/Whyus'
import Portfolio from './components/Portfolio'
import Swiper from './components/Swiper'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Skiperui from './components/Skiperui'
const App = () => {
  return (
    <>
    <Navbar />
    <Hero />
    <Service />
    <Work/>
    <Whyus/>
    <Portfolio/>
    <Swiper />
    <Contact />
    <Footer/>
  
    </>
  )
}

export default App