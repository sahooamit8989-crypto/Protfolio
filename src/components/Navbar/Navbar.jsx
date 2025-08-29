import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/pr2.jpg'
import { Link } from 'react-scroll'
import manu_icon from '../../assets/edusity_assets/menu-icon.png'

const Navbar = () => {
  const [sticky,setSticky]=useState(false)
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      window.scrollY >50 ? setSticky(true) : setSticky(false)
    })
  },[])

  const [mobileManu,setMobileMenu]=useState(false)
  const togglemenu=()=>{
      mobileManu ? setMobileMenu(false):setMobileMenu(true)

  }
  return (
       <nav className={`container ${sticky ? 'dark-nav' :''}`}>
        <img src={logo} alt="" className='logo' />
        <ul className={mobileManu ? '':"hide-mobile-menu"}>
          <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link></li>
          <li><Link to='about' smooth={true} offset={-260} duration={500}>About us</Link></li>
          <li><Link to='program' smooth={true} offset={-190} duration={500}>Projects</Link></li>
          {/* <li><Link to='about' smooth={true} offset={-150} duration={500}>About us</Link></li> */}
          <li><Link to='campus' smooth={true} offset={-260} duration={500}>Skills</Link></li>
          <li><Link to='testimonials' smooth={true} offset={-240} duration={500} >Social Media</Link></li>
          <li><Link to='contact' smooth={true} offset={-260} duration={500} className='btn'>Contact us</Link></li>
          
        </ul>
        <img src={manu_icon} alt="" className='menu-icon' onClick={togglemenu} />
        
       </nav>
  )
}

export default Navbar