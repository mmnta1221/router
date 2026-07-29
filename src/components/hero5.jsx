import { useState } from 'react'
import indian from "../assets/indian.png"
import social from "../assets/Social wrapper.png"
import './hero5.scss'
import Header from '../components/header'

function Hero5() {
 

  return (
    <>
    <Header />
    <section className='hero5'>
     <div className='block1'>
        <img src={indian}alt="" />
     </div>
     <div className='block2'>
        <h1>Hey there, I’m Andrew Jonhson <br /> and welcome to my Blog</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor <br /> incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque <br /> viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus.</p>
        <img src={social} alt="" />
     </div>
      
      
    </section>

    </>
  )
}

export default Hero5