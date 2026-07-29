import { useState } from 'react'
import men from "../assets/man.png"
import './hero3.scss'
import Header from '../components/header'
import imgg from "../assets/imgg.png"
import label from "../assets/Category label.png"
function Hero3() {
 

  return (
    <>
    <Header />
    <section className='hero3'>
      <div className='block1'>
        <div>
            <img src={imgg} alt="" />
        </div>
        <div>
            <h3>Andrew Jonson</h3>
            <p>Posted on 27th January 2022</p>
        </div>
      </div>

      <div className='block2'>
        <h1>Step-by-step guide to choosing <br /> great font pairs</h1>
      </div>

      <div className='block3'>
        <img src={label} alt="" />
      </div>



      
      
    </section>

    </>
  )
}

export default Hero3