import { useState } from 'react'

import './hero.scss'
import Header from '../components/header'

function Hero() {
 

  return (
    <>
    <Header />
    <section className='hero'>
        <div className='back'>
            
        <h3>POSTED ON <span> STARTUP</span></h3>
        <h1>Step-by-step guide to choosing <br /> great font pairs</h1>
        <p>By <span>James West</span>   |   May 23, 2022</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu <br /> fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
        <button>Read More </button>
        </div>

    </section>

    </>
  )
}

export default Hero
