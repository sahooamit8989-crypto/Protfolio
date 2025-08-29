
import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Programs from './components/Programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Campus from './components/Campus/campus'
import Testimorials from './components/Testimorials/Testimorials'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import VideoPlayer from './components/VideoPlayer/VideoPlayer'

const App = () => {
  const [playState, setPlayState] = useState(false)

  return (
    <div>
      <Navbar />
      <div id="hero">
        <Hero />
      </div>
      <div className='container'>
        <div id="about">
          <About setPlayState={setPlayState} />
        </div>
        <Title subTitle="" title="My Work" />
        <div id="program">
          <Programs />
        </div>
        {/* <div id="about">
          <About setPlayState={setPlayState} />
        </div> */}
        <Title subTitle="" title="My Skills" />
        <div id="campus">
          <Campus />
        </div>
        <Title subTitle="" title="Social Media" />
        <div id="testimonials">
          <Testimorials />
        </div>
        <Title subTitle="Contact Us" title="Get in Touch" />
        <div id="contact">
          <Contact />
        </div>
        <Footer />
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState} />
    </div>
  )
}

export default App
