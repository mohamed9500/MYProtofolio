import React from 'react'
import './Skills.css'
import Css from '../../assets/css3.svg'
import XpressJs from '../../assets/expressjs.svg'
import Figma from '../../assets/figma.svg'
import Javascript from '../../assets/javascript.svg'
import MongoDB from '../../assets/mongodb.svg'
import NodeJs from '../../assets/nodejs.svg'
import ReactJs from '../../assets/reactjs.svg'
import Tailwind from '../../assets/tailwindcss.svg'


const SkillsData = [
  {
    id: 1,
    image: Css,
    title: 'Css',
    description: 'User Interface',
  },
  {
    id: 2,
    image: XpressJs,
    title: 'XpressJs',
    description: 'Node Framework',
  },
  {
    id: 3,
    image: Tailwind,
    title: 'Tailwind',
    description: 'User Interface',
  },
  {
    id: 4,
    image: ReactJs,
    title: 'ReactJs',
    description: 'Framework',
  },
  {
    id: 5,
    image: Figma,
    title: 'Figma',
    description: 'Design Tool',
  },
  {
    id: 6,
    image: Javascript,
    title: 'Javascript',
    description: 'User Interface',
  },
  {
    id: 7,
    image: MongoDB,
    title: 'MongoDB',
    description: 'Database',
  },
  {
    id: 8,
    image: NodeJs,
    title: 'NodeJs',
    description: 'Web Server',
  },
]






function Skills() {
  return (
    <section className='skills' id='skills'>
      <div className='top_section'>
        <h5>What skills I Have</h5>
        <h2>My Experiance</h2>
      </div>
      <div className="container container_skills">

        {SkillsData.map(({ id, image, title, description }) => (
          <article className='card_skill' key={id}>
            <div className="icon">
              <img src={image} alt="" />
            </div>

            <div className='content'>
              <h4>{title}</h4>
              <p className='text_light'> {description}</p>
            </div>
          </article>
        ))}

      </div>
    </section>
  )
}

export default Skills