import React from 'react'
import './Nav.css'
import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { BiBook } from "react-icons/bi";
import { RiServiceLine } from "react-icons/ri";
import { BiMessageSquareDetail } from "react-icons/bi";
import { useState } from 'react';
function Nav() {
  const [activeNav,setActiveNav]=useState("#")
  return (
    <nav>
      <a className={activeNav==="#" ? "active" : ""} onClick={()=>setActiveNav("#")} href="#"><IoHomeOutline /></a>
      <a className={activeNav==="#about" ? "active" : ""} onClick={()=>setActiveNav("#about")} href="#about"><LuUserRound /></a>
      <a className={activeNav==="#services" ? "active" : ""} onClick={()=>setActiveNav("#services")} href="#services"><BiBook /></a>
      <a className={activeNav==="#projects" ? "active" : ""} onClick={()=>setActiveNav("#projects")} href="#projects"><RiServiceLine /></a>
      <a className={activeNav==="#cotact" ? "active" : ""} onClick={()=>setActiveNav("#contact")} href="#contact"><BiMessageSquareDetail /></a>
    </nav>
  )
}

export default Nav






