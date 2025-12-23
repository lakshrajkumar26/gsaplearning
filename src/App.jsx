import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useGSAP } from '@gsap/react'
import './App.css'
import gsap from 'gsap'

function App() {
  const [count, setCount] = useState(0)

  //   const uselaksh = useRef(null);   // step 1 -> name ref 
  const uselaksh = useRef();
 
  // GSAP step 1 first install (npm install gsap @gsap/react) then => use this Hook useGSAP( () => {}) then => gsap. 
  useGSAP( () => {
    //step 3  use ref using NameofRef.current
 gsap.from(uselaksh.current, {
    x:1500,
    duration:5,
    delay:0.5,
    rotate:360,
 })
  })
  
  return (
    <>
     {/* step 2 attach ref to anything */}
    <div ref={uselaksh} className='box1'>
      <h1>Hello from GSAP</h1>
    </div>
    </>
  )
}

export default App
