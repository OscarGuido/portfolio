import React from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import Education from './components/Education'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Hobbies from './components/Hobbies'
import Footer from './components/Footer'
import PluginInitializer from './PluginInitializer'

export default function App(){
  return (
    <div className="site-root" style={{fontFamily: 'Roboto, sans-serif'}}>
      <Header />
      <main className="site-main">
        <Banner />
        <Education />
        <Experience />
        <Certifications />
        <Projects />
        <Hobbies />
      </main>
      {/* Initialize jQuery plugins after components mount */}
      <PluginInitializer />
      <Footer />
    </div>
  )
}
