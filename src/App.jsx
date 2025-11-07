import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { QuizProvider } from './context/QuizContext'
import Quiz from './components/Quiz'
import { data } from './data/questions'

function App() {
  

    
  return (
    <>
     <QuizProvider>
      <h2>Test your Knowledge</h2>
      <Quiz/>
     </QuizProvider>
    </>
  )
}

export default App
