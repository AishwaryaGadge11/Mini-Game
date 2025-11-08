import React, { useEffect, useState } from 'react'
import { useQuiz } from '../context/QuizContext'

const QuizTimmer = ({duration}) => {
  const[timeleft,setTimeleft] = useState(duration)
  const{nextQuestion,resetQuiz} = useQuiz()
  useEffect(()=>{
        if(timeleft===0){
          nextQuestion()
            resetQuiz()
            setTimeleft(duration)
          return
        }
        const timer = setTimeout(()=>{
                  setTimeleft((prev)=>prev-1)
        },1000)
        return () => clearTimeout(timer);
  },[timeleft,nextQuestion])
  return (
     <div className="text-center text-lg font-semibold text-red-600">
      ⏳ Time Left: {timeleft}s
    </div>
  )
}

export default QuizTimmer