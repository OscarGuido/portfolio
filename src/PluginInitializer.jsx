import { useEffect } from 'react'

export default function PluginInitializer(){
  useEffect(()=>{
    const header = document.querySelector('.header_area')
    if (!header) return

    const navOffsetTop = header.offsetHeight + 10

    function onScroll(){
      const scroll = window.scrollY || window.pageYOffset
      const menu = document.querySelector('.header_area .main-menu')
      if (!menu) return
      if (scroll >= navOffsetTop) menu.classList.add('navbar_fixed')
      else menu.classList.remove('navbar_fixed')
    }

    window.addEventListener('scroll', onScroll)

    return ()=>{
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return null
}
