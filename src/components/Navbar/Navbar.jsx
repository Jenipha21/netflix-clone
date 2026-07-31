import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search from '../../assets/search_icon.svg'
import bell from '../../assets/bell_icon.svg'
import profile from '../../assets/profile_img.png'
import caret from '../../assets/caret_icon.svg'
import { logout } from '../../Firebase'


const Navbar = () => {

  // const navRef=useRef(null);

  // useEffect(()=>{
  //   window.addEventListener('scroll',()=>{
  //     if(window.scrollY >= 80){
  //       navRef.current.classList.add('nav-dark')
  //     }else{
  //       navRef.current.classList.remove('nav-dark')
  //     }
  //   })
  // },[])

  
  const navRef=useRef(null);

  useEffect(()=>{
    const handleScroll = () => {
      if (!navRef.current) return;
      if(window.scrollY >= 80){
        navRef.current.classList.add('nav-dark')
      }else{
        navRef.current.classList.remove('nav-dark')
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // set initial state
    return () => window.removeEventListener('scroll', handleScroll)
  },[])
  return (
    
      <div ref={navRef} className='navbar'>
      <div className='nav-left'>
        <img src={logo} alt="logo" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className='nav-right'>
        <img src={search} alt="icons" />
        <p>Children</p>
       <img src={bell} alt="icons" />
       <div className='nav-profile'>
        <img src={profile} alt="" />
        <img src={caret} alt="" />
        <div className="dropdown">
          <p onClick={()=>{logout()}}>Sign out of Netflix</p>
        </div>
       </div>

      </div>
</div>
      
  
  )
}

export default Navbar
