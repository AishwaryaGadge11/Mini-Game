import React from 'react'
import { useQuiz } from '../context/QuizContext'

const Questions = () => {
    const{checkAnswer,questions,currentIndex} =useQuiz()
    const currentque = questions[currentIndex].question
//    console.log(questions)
    const options = questions[currentIndex].options
    let shuffle= options.sort(()=>Math.random() -0.5)
   // console.log(shuffle);
    
  return (
   <>
   <h2>{currentque}</h2>
   <div className='flex flex-col gap-2 mt-2'>
{
    shuffle.map((ans,i)=>(

          <button className='focus:outline-none' key={i} onClick={()=>checkAnswer(ans)}>{ans}</button>

    ))
   }
   </div>
   
   </>
  )
}

export default Questions