import React from 'react'

export default function Education(){
  return (
    <section className="education-area" id="education">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-6 col-md-12 education-image">
            <img src="/img/FIEscudo.png" alt="FIE" className="img-fluid" />
          </div>
          <div className="col-lg-6 col-md-12 education-title">
            <h2 className="text-uppercase pt-5"><span>Education</span></h2>
            <div className="paragraph py-4 w-75">
              <p className="para">I studied Computer Engineering at Faculty of Electrical Engineering, UMSNH, in Morelia, Michoacan, Mexico from 2015 to 2020.</p>
              <p className="para">I started learning programming basics in C, POO in Java, shell-script Linux, logic and a lot of Math. I also learned a lot about databases, data structure, computer networks and electronics. In my last semesters I took subjects like artificial intelligence, computer vision, real-time programming and algorithm analysis.</p>
            </div>
            <button type="button" className="btn button primary-button text-uppercase">Download CV</button>
          </div>
        </div>
      </div>
    </section>
  )
}
