import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import './App.css'
import { FaGithub, FaLinkedin } from "react-icons/fa";

function App() {
  return (
    <div className='app'>

      <header className='app-header'>
        <a className='site-name' href="#top"><img className='site-name-img' src="./public/profileImage.png" alt="profile picture" width={60} height={60}/>Mark Chaitra</a>

        <nav className='site-nav'>
          <a className='site-nav-link' href="#about">About</a>
          <a className='site-nav-link' href="#projects">Projects</a>
          <a className='site-nav-link' href="#contact">Contact</a>
        </nav>

        <div className='app-header-extra'>
          <a className='app-header-extra-link' href="https://github.com/MarkChaitra" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={24} /></a>
          <a className='app-header-extra-link' href="https://linkedin.com/in/mark-chaitra-694703293" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={24} /></a>
        </div>

      </header>

      <main className='site-main'>

        <section className='about-card'>
          hi
        </section>

      </main>

    

    </div>

  )
}

export default App
