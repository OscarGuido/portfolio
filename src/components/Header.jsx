import React from 'react'

export default function Header(){
  return (
    <header className="header_area">
      <div className="main-menu">
        <nav className="navbar navbar-expand-lg navbar-light">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">Oscar Guido</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon" />
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <div className="me-auto" />
              <ul className="navbar-nav">
                <li className="nav-item"><a className="nav-link" href="#education">Education</a></li>
                <li className="nav-item"><a className="nav-link" href="#experience">Experiencie</a></li>
                <li className="nav-item"><a className="nav-link" href="#certifications">Certifications</a></li>
                <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
                <li className="nav-item"><a className="nav-link" href="#hobbies">Hobbies</a></li>
                <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
