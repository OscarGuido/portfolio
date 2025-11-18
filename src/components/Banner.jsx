import React from 'react'

export default function Banner(){
  return (
    <section className="site-banner">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-12 site-title">
            <h3 className="title-text">Hi!</h3>
            <h1 className="title-text text-uppercase">I am Oscar</h1>
            <h4 className="title-text text-uppercase">Software engineer</h4>
            <div className="site-buttons">
              <div className="d-flex flex-row flex-wrap">
                <a href="#contact" className="btn button primary-button mr-4 text-uppercase">Contact me</a>
                <a href="#" className="btn button secondary-button text-uppercase">Get CV</a>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12 banner-image">
            <img src="/img/banner/banner.png" alt="banner-img" className="img-fluid" />
          </div>
        </div>
      </div>
    </section>
  )
}
