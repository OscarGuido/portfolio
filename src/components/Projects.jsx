import React, { useEffect, useRef, useState } from 'react'
import Isotope from 'isotope-layout'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

export default function Projects(){
  const gridRef = useRef(null)
  const isoRef = useRef(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImage, setLightboxImage] = useState(null)

  const items = [
    { id: 1, category: 'mobile', img: '/img/certifications/flutter.png', title: 'News App with Flutter', desc: 'App developed in Flutter thats shows the latest news using an API, BLoC Pattern and Providers', tech: 'Flutter + NewsAPI', href: 'https://github.com/OscarGuido/flutter-noticias' },
    { id: 2, category: 'mobile', img: '/img/certifications/flutter.png', title: 'Prodcuts App with Flutter', desc: 'App developed in Flutter thats shows the latest news using an API, BLoC Pattern and Providers', tech: 'Flutter + NewsAPI', href: 'https://github.com/OscarGuido/flutter-noticias' },
    { id: 3, category: 'web', img: '/img/projects/bootstrap.png', title: 'Personal Porfolio', desc: 'Responsive portfolio developed using tools like Owl Carousel, Magnific Popup and Isotope', tech: 'HTML / CSS / JS + Bootstrap', href: '#' }
  ]

  useEffect(()=>{
    if (gridRef.current){
      isoRef.current = new Isotope(gridRef.current, { itemSelector: '.element-item', layoutMode: 'fitRows' })
    }

    return ()=>{
      if (isoRef.current){
        isoRef.current.destroy()
        isoRef.current = null
      }
    }
  }, [])

  function handleFilter(filter){
    if (!isoRef.current) return
    isoRef.current.arrange({ filter: filter === '*' ? '*' : `.${filter}` })
  }

  function openLightbox(img){
    setLightboxImage(img)
    setLightboxOpen(true)
  }

  return (
    <section className="projects-area" id="projects">
      <div className="container">
        <div className="projects-title pb-5">
          <h1 className="text-uppercase title-h1">Projects</h1>
        </div>

        <div className="button-group">
          <button type="button" className="active" id="btn1" onClick={()=>handleFilter('*')}>All</button>
          <button type="button" onClick={()=>handleFilter('mobile')}>Mobile</button>
          <button type="button" onClick={()=>handleFilter('web')}>Web</button>
        </div>

        <div className="row grid" ref={gridRef}>
          {items.map(item => (
            <div key={item.id} className={`col-lg-4 col-md-6 col-sm-12 element-item ${item.category}`}>
              <div className="project">
                <div className="img">
                  <img src={item.img} alt={item.title} className="img-fluid img-project" style={{cursor: 'pointer'}} onClick={()=>openLightbox(item.img)} />
                </div>
                <div className="title py-4">
                  <p className="bold">{item.title}</p>
                  <p className="para">{item.desc}</p>
                  <p className="para">{item.tech}</p>
                  <p className="para"><a target="blank" className="btn btn-success" href={item.href}>View project</a></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {lightboxOpen && (
        <Lightbox open={lightboxOpen} close={()=>setLightboxOpen(false)} slides={[{src: lightboxImage}]} />
      )}
    </section>
  )
}
