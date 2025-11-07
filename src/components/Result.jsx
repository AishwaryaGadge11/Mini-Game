import React from 'react'
import { useQuiz } from '../context/QuizContext'

const Result = () => {
    const{questions,score}=useQuiz()
  return (
    <div>
        <h2>Test is completed</h2>
        <p>Your score is {score} out of {questions.length}</p>
    </div>
  )
}

export default Result