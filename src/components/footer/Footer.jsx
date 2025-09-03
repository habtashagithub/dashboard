import React from 'react'
import "./footer.css"
const Footer = () => {
  return (
    <footer>
      <div className="waves">
        <div className="wave" id="wave1"></div>
        <div className="wave" id="wave2"></div>
        <div className="wave" id="wave3"></div>
        <div className="wave" id="wave4"></div>
      </div>
      {/*<ul className='social_icon'>
        <li>
          <a href="https://web.facebook.com/bucha.shambel.2025/">
         <ion-icon name="logo-facebook" ></ion-icon>
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/hashas2881/">
         <ion-icon name="logo-instagram" ></ion-icon>
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/habtamua-shambel-sarato-840003219/">
         <ion-icon name="logo-linkedin" ></ion-icon>
          </a>
        </li>
      </ul>*/}
      <ul className='menu'>
        <li>
          <a href="#">Home</a>
        </li>
         <li>
          <a href="#">About</a>
        </li>
         <li>
          <a href="#">Service</a>
        </li>
         <li>
          <a href="#">Team</a>
        </li>
         <li>
          <a href="#">Contact</a>
        </li>
      </ul>
      <p>@2025 Habtamua</p>
    </footer>
  )
}

export default Footer;
