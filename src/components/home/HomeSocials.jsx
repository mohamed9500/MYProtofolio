import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { TbBrandDribbbleFilled } from "react-icons/tb";
function HomeSocials() {
  return (
    <div className='home_socials'>
        <a href="#" target='_blank'><FaLinkedin/></a>
        <a href="#" target='_blank'><FaGithub /></a>
        <a href="#" target='_blank'><TbBrandDribbbleFilled /></a>
    </div>
  )
}

export default HomeSocials