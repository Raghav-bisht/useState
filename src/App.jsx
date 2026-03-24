import React from 'react'
import { useState } from 'react'

const App = () => {
  const [num, setnum] = useState(0)
  function increase(){
    setnum(num+1)
    
  }
  function setZero(){
    setnum(0)
  }
  function decrease(){
    setnum(num-1)
  }
  function inc5(){
    setnum(num+5)
  }
 
  return (

    <div>
      <h1 className='h'>{num}</h1>
      <button className='btn' onClick={increase} >Increase</button>
      <button className='btn' onClick={decrease} >Decrease</button><br/>
      <button className='btn' onClick={inc5} >JUMP BY 5</button>
      <button className='btn' onClick={setZero} >Set 0</button>
    </div>
  )
}

export default App

