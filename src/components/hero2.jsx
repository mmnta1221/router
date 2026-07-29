import { useState } from 'react'
import men from "../assets/man.png"
import './hero2.scss'
import Header from '../components/header'

function Hero2() {
 

  return (
    <>
    <Header />
    <section className='hero2'>
        <div className='text'>
        <h3>FEATURED POST</h3>
        <h1>Step-by-step guide to choosing <br /> great font pairs</h1>
        <p>By <span>John Doe</span>  l  May 23, 2022</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu <br /> fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
        <button>Read More </button>
        </div>
        <div>
            <img src={men} alt="" />
        </div>
    </section>

    </>
  )
}

export default Hero2