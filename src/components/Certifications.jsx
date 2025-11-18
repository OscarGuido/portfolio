import React, { useEffect, useRef, useState } from 'react'
import Isotope from 'isotope-layout'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

export default function Certifications(){
  const gridRef = useRef(null)
  const isoRef = useRef(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImage, setLightboxImage] = useState(null)

  const items = [
    { id: 1, category: 'mobile', img: '/img/certifications/flutter.png', title: 'Flutter: Your complete development guide for IOS and Android', subtitle: 'Udemy. October, 2020' },
    { id: 2, category: 'programming', img: '/img/certifications/python.png', title: 'Python Programming', subtitle: 'Faculty of Electrical Engineering UMSNH. June, 2019' },
    { id: 3, category: 'network', img: '/img/certifications/ccna.jpeg', title: 'CCNA Routing and Switching: Introduction to Networks', subtitle: 'CISCO Networking Academy. February, 2019' }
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
    <section className="certifications-area" id="certifications">
      <div className="container">
        <div className="certifications-title pb-5">
          <h1 className="text-uppercase title-h1">Certifications</h1>
          <p className="para">I love learning new things, wich is why I keep taking courses on different platforms like Udemy. Right now I'm learning React. Below you will see a list of courses that I have finished.</p>
        </div>

        <div className="button-group">
          <button type="button" className="active" id="btn1" onClick={()=>handleFilter('*')}>All</button>
          <button type="button" onClick={()=>handleFilter('mobile')}>Mobile</button>
          <button type="button" onClick={()=>handleFilter('network')}>Networks</button>
          <button type="button" onClick={()=>handleFilter('programming')}>Programming</button>
        </div>

        <div className="row grid" ref={gridRef}>
          {items.map(item => (
            <div key={item.id} className={`col-lg-4 col-md-6 col-sm-12 element-item ${item.category}`}>
              <div className="our-certifications">
                <div className="img">
                  <img src={item.img} alt={item.title} className="img-fluid img-certificado" style={{cursor: 'pointer'}} onClick={()=>openLightbox(item.img)} />
                </div>
                <div className="title py-4">
                  <br />
                  <p className="bold">{item.title}</p>
                  <p className="para">{item.subtitle}</p>
                  <p className="para"><a target="blank" className="btn btn-success">View certification</a></p>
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
