import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/edusity_assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-text">
            <h1>“Hi, I’m Amit Sahoo — Full Stack Developer”</h1>
            <p>“I love building fast, responsive, and user-friendly web applications 
              using modern technologies like React, Node.js, and MongoDB.
               Always eager to learn and create solutions that make an impact.”</p>
               <br />
                <button className='btn'>Explore more <img src={dark_arrow} alt=""/></button>
        </div>
    </div>
  )
}

export default Hero