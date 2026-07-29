import { useState } from 'react'
import Header from './components/header'
import Hero5 from './components/hero5'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Hero from './components/Hero'
import Hero3 from './components/hero3'
import Hero2 from './components/hero2'
import Hero4 from './components/hero4'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   
      <BrowserRouter>
      <Routes>
        <Route path='/' element={< Hero/>} />
        <Route path='/Blog' element={< Hero2/>} />
        <Route path='/About' element={< Hero3/>} />
          <Route path='/Contact' element={< Hero4/>} />
      
        
          

      </Routes>
    
      </BrowserRouter>
    </>
  )
}

export default App
