import React from 'react'
import './Footer.css'
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
function Footer() {
  return (
    <footer className="footer">
      <a href="#" className='footer_logo'>Creative Space</a>
     <ul className='permalinks'>
      <li><a href="#">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#services">Services</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>

     </ul>
      <div className="footer_socials">
        <a href="#" target='_blank'><FaFacebook /></a>
        <a href="#" target='_blank'><FaInstagramSquare /></a>
        <a href="#" target='_blank'><FaXTwitter /></a>
      </div>
      <div className='footer_copyright'></div>
      <small>&copy;<a href="#">Creative Space</a>All Rights Reserved</small>

    </footer>
  )
}

export default Footer