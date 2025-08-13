import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TestUseEffect from './components/TestUseEffect.jsx'
import TestUseState from './components/TestUseState.jsx'
import TextInput from './components/TextInput.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <TestUseEffect />
    <TestUseState />
    <TextInput />
    </>
  )
}

export default App
