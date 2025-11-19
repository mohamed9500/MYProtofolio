import React from 'react'
import Me from '../../assets/me.jpg'
import './home.css'
import CV from '../../assets/cv.pdf'
import HomeSocials from './HomeSocials'

function Home() {
  return (
    <div className='home'>
      <div className="container home_container">
        <h4>Hello I'm</h4>
        <h1>Mohamed Ebrahem</h1>
        <h4 className="text-light">Frontend Developer</h4>
          <div className="btns">
            <a href={CV} className='btn btn-primary' download>Download Cv</a>
            <a href="#" className='btn btn-primary'>Lets Talk</a>
          </div>

         
          
          <div className="me">
            <img src={Me} alt="me" />

               <a href="#about" className='scroll_down'>Scroll Down</a>

           <HomeSocials />
          </div>
      </div>
    </div>
  )
}

export default Home