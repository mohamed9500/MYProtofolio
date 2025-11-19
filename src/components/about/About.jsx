import React from 'react'
import './About.css'
import ImageME from '../../assets/me-about.jpg'
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";
function About() {
  return (
    <section className="about" id="about">
      <div className="top_section">
        <h5>Get To Know</h5>
        <h2>About Me</h2>
      </div>
      <div className="container about_container">
        <div className="about_me">
          <div className="about_me_image">
            <img src={ImageME} alt="" />
          </div>
        </div>
        <div className="about_content">
          <div className="about_cards">

            <div className="about_card">
              <FaAward className='about_icon'/>
              <h5>Experience</h5>
              <small>University Student</small>
            </div>
            <div className="about_card">
              <FiUsers className='about_icon'/>
              <h5>Clients</h5>
              <small>0+ worldwide</small>
            </div>
            <div className="about_card">
              <VscFolderLibrary className='about_icon'/>
              <h5>Projects</h5>
              <small>3+ Completed</small>
            </div>
          
          </div>
            <p>A front-end developer is a software professional
               who creates the user-facing parts of websites 
              user sees and interacts with in their browser. 
              This role is pivotal in crafting an engaging and intuitive user experience
              (UX) by ensuring that the interface is not only visually appealing but also functional
              performant, and accessible across various devices and browsers.</p>

              <a href="#contact" className='btn btn-primary'>Let's Talk</a>
        </div>
      </div>
    </section>
  )
}

export default About