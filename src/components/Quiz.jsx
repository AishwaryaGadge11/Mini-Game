import React from 'react'
import { useQuiz } from '../context/QuizContext'
import Result from './Result';
import Questions from './Questions';

const Quiz = () => {
    const{finished} = useQuiz();
    if(finished)  return <Result/>
  return (
    <Questions/>
  )
}

export default Quiz