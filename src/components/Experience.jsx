import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

export default function Experience(){
  const slides = [
    {
      img: '/img/certifications/flutter.png',
      title: 'Mobile developer',
      subtitle: 'Everhard Inmobiliaria. Internship',
      date: 'August, 2020 to January, 2021',
      bullets: [
        'Creating MySQL databases.',
        'Developing backend with PHP.',
        'Developing Android apps using Android Studio and Java.',
        'Developing multiplatform mobile applications with Flutter.'
      ]
    },
    {
      img: '/img/FIEscudo.png',
      title: 'Web developer',
      subtitle: 'Freelance',
      date: 'August, 2020 to date',
      bullets: [
        'Static web page development with HTML, CSS and JS.',
        'Frontend development with HTML, CSS, JS and Bootstrap.',
        'Creating analytical applications with QlikSense and SQL Server.'
      ]
    }
  ]

  return (
    <section className="experience-area" id="experience">
      <div className="container">
        <div className="row text-center">
          <div className="col-12">
            <div className="experience-title">
              <h1 className="text-uppercase title-h1">Experience</h1>
              <p className="para">I have experience developing backend with PHP, creating databases in both MySQL and SQL Server, developing front end with HTML, CSS, Javascript and Bootstrap. I also have experience developing mobile applications with Flutter and for a while I also developed them in Java using Android Studio.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container carousel py-lg-5">
        <Swiper
          spaceBetween={20}
          loop={true}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            0: { slidesPerView: 1 },
            800: { slidesPerView: 2 }
          }}
        >
          {slides.map((s, i) => (
            <SwiperSlide key={i}>
              <div className="client row">
                <div className="col-lg-3 col-md-12 client-img">
                  <img src={s.img} alt={s.title} className="img-fluid" />
                </div>
                <div className="col-lg-9 col-md-12 education-client">
                  <h4 className="text-uppercase">{s.title}</h4>
                  <p className="para">{s.subtitle}</p>
                  <p className="para">{s.date}</p>
                  <p className="para">
                    <ul>
                      {s.bullets.map((b, idx) => <li key={idx} className="activity">{b}</li>)}
                    </ul>
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
