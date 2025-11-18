import React from 'react'

export default function Hobbies(){
  return (
    <section className="hobbies-area" id="hobbies">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center hobbies-title">
            <h1 className="text-uppercase title-text">Hobbies</h1>
            <p className="para">Some things I love to do in my free times.</p>
          </div>
        </div>
        <div className="container hobbies-list">
          <div className="row">
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="hobbies">
                <div className="hobbies-img text-center py-4">
                  <img src="/img/hobbies/chess4.png" alt="hobbies-1" />
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title text-uppercase font-roboto">Chess</h5>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="hobbies">
                <div className="hobbies-img text-center py-4">
                  <img src="/img/hobbies/basketball.png" alt="hobbies-1" />
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title text-uppercase font-roboto">Basketball</h5>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="hobbies">
                <div className="hobbies-img text-center py-4">
                  <img src="/img/hobbies/book.png" alt="hobbies-1" />
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title text-uppercase font-roboto">Reading</h5>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="hobbies">
                <div className="hobbies-img text-center py-4">
                  <img src="/img/hobbies/jogging.png" alt="hobbies-1" />
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title text-uppercase font-roboto">Jogging</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
