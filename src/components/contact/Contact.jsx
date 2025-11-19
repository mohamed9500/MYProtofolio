import React, { useRef } from 'react';
import './Contact.css'
import { MdOutlineEmail } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";
import emailjs from '@emailjs/browser';

const ContactData = [
  {
    id: 1,
    icon: <MdOutlineEmail />,
    title: 'Email',
    info: 'mohebra9500@gmail.com',
    link: 'mailto:mohebra9500@gmail.com'
  },
  {
    id: 2,
    icon: <RiMessengerLine />,
    title: 'Messenger',
    info: 'Eng Abdo Ebrahem',
    link: 'https://m.me/abdo.Ebrahem.390251',
  },
  {
    id: 3,
    icon: <BsWhatsapp />,
    title: 'WhatsApp',
    info: '+201552920470',
    link: 'https://wa.me/201552920470',
  }

]


function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_fi37z2s', 'template_3a26dup', form.current, 'UOUzzFpnYpyLYqaIz',)
      e.target.reset()
  };


  return (
    <section className="contact" id="contact">
      <div className="top_section">
        <h5>Get In Touch</h5>
        <h2>Contact Me</h2>
      </div>
      <div className="container contact_container">
        <div className="contact_options">
          {ContactData.map(({ id, icon, title, info, link }) => (
            <article key={id} className="contact_option">
              {icon}
              <h4>{title}</h4>
              <h5>{info}</h5>
              <a href={link} target="_blank">Send a message</a>
            </article>
          ))}

        </div>
        <form ref={form} onSubmit={sendEmail}>
          <input type="text" name="name" placeholder='Your Full Name' required />
          <input type="email" name="email" placeholder='Your Email' required />
          <textarea name="message" rows="6" placeholder='Your Message' required></textarea>
          <button type="submit" className='btn btn-primary'>Send Message</button>
        </form>
      </div>


    </section>
  )
}

export default Contact