import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Books } from './components/Books'
import { Student } from './components/Student'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* <Books></Books> */}
      <Student></Student>
    </div>
  )
}

export default App
