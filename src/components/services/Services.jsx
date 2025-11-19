import React from 'react'
import './Services.css'
import { MdDesignServices } from "react-icons/md";
import { IoIosRocket } from "react-icons/io";
import { FaCode } from "react-icons/fa";

function Services() {
  return (
    <section id='services'>
      <div className='top_section'>
        <h5>What I Offer</h5>
        <h2>Services</h2>
      </div>

      <div className="container container_services">
        <article className='card'>
          <MdDesignServices className='icon' />
          <h3>Web Design</h3>
          <p className='text-light'>
            Web Design is the process of creating and designing websites that are visually appealing,
            user-friendly, and functional. It focuses on both the look (UI - User Interface)
            and the experience (UX - User Experience).
          </p>
        </article>

        <article className='card'>
          <IoIosRocket className='icon' />
          <h3>Fast Performance</h3>
          <p className='text-light'>
            Fast Performance means a website loads quickly, responds instantly to user actions,
            and runs smoothly on all devices. Slow websites lead to high bounce rates.
            Google uses page speed as a ranking factor.
          </p>
        </article>

        <article className='card'>
          <FaCode className='icon' />
          <h3>Clean Code</h3>
          <p className='text-light'>
            Clean Code is code that is easy to read, understand, and maintain. It follows best practices
            and standards so that other developers
            Focuses on clarity, not clever tricks. Reduces bugs and improves development speed.
          </p>
        </article>
      </div>
    </section>
  )
}

export default Services;
