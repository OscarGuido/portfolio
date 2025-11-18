import React from 'react'

export default function Footer(){
  return (
    <footer className="footer-area" id="contact">
      <div className="container">
        <div className="site-logo text-center py-4">
          <h2 className="logo">Oscar Guido</h2>
        </div>
        <div className="social text-center">
          <h5 className="text-uppercase">Contact me</h5>
          <a href="https://mail.google.com/mail/u/0/?fs=1&to=oscar.guido.delgado@gmail.com&su=OFERTA_EMPLEO&body=Hola&tf=cm"><i className="fa fa-envelope"></i></a>
          <a href="tel:+524434480968"><i className="fa fa-phone-square"></i></a>
          <a href="https://www.linkedin.com/in/oscar-guido/"><i className="fab fa-linkedin"></i></a>
          <a href="https://github.com/OscarGuido/"><i className="fab fa-github"></i></a>
        </div>
        <div className="copyrights text-center">
          <p className="para">Copyright &copy; All rights reserved | This page was made by <a href="#"><span style={{color: 'var(--primary-color)'}}>Oscar Guido</span></a></p>
        </div>
      </div>
    </footer>
  )
}
