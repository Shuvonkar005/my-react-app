import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero from './Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className='text-4xl text-center' >Hello World!!</h1>
     <Hero></Hero>
    </>
  )
}

export default App
