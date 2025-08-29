import React from 'react'
import './About.css'
import about_img from '../../assets/my2.jpg'
// import play_icon from '../../assets/edusity_assets/play-icon.png'
const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img' />
            {/* <img src={play_icon} alt="" className='play-icon' onClick={()=>{setPlayState(false)}} /> */}
        </div>
        <div className="about-right">
            <h3>ABOUT</h3>
            <h2>Hi, I’m Amit Sahoo</h2>
            <p>I’m an aspiring Full Stack Web Developer with a 
              strong foundation in the MERN stack (MongoDB, Express.js, React, Node.js). I enjoy turning ideas into 
              reality by building scalable, secure, and user-friendly applications.</p>
            <p>I started my journey with a curiosity 
              for technology and soon discovered my passion for
               developing web apps that solve real-world problems. Over time, I’ve worked
                on projects ranging from simple landing pages to full-fledged web applications with authentication, 
              databases, and API integration.</p>
            <p>I’m always eager to learn new 
              technologies, take on challenges, and collaborate
               with like-minded people. My goal is to create applications
                that not only function smoothly but also
               provide a great user experience.</p>
             <p>When I’m not coding, I’m usually exploring 
              new tools, reading about startups, or sharpening my problem-solving 
              skills through coding challenges.</p>  

        </div>

    </div>
  )
}

export default About