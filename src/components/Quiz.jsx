import React from 'react'
import { useQuiz } from '../context/QuizContext'
import Result from './Result';
import Questions from './Questions';
import QuizTimmer from './QuizTimer';

const Quiz = () => {
    const{finished} = useQuiz();
    if(finished)  return <Result/>
  return (
   <>
      <QuizTimmer duration={30} />
    <Questions/>
 
   </>
  )
}

export default Quiz