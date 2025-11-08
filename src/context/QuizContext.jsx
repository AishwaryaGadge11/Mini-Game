import { createContext, useContext, useEffect, useState } from "react";
import { data } from "../data/questions.js";




const QuizContext = createContext()


export const QuizProvider = ({children}) => {
   
    const[questions] =useState(()=>{
        const saved = localStorage.getItem("questions")
        if(saved){
            return JSON.parse(saved)
        }else{
            return data
        }
    })
useEffect(()=>{
     
        localStorage.setItem("questions",JSON.stringify(data))
    
    },[])
    const[currentIndex,setCurrentIndex] = useState(0)
    const[score,setScore]=useState(0)
     const[finished,setFinished] =useState(false)

        const correct = questions[currentIndex].answer
      //  console.log("correct ans is",correct)
     const nextQuestion=()=>{
         if(currentIndex+1 < questions.length){
                  setCurrentIndex(currentIndex+1)
         }else{
            setFinished(true)
         

         }
     }
     const checkAnswer =(ans)=>{
         if(ans=== correct){
            setScore(score+1)
         }
            nextQuestion()
         
     }
     const resetQuiz = () => {
  setCurrentIndex(0);
  setScore(0);
  setFinished(false);
};

    
    
  return (
  <QuizContext.Provider
  value={{
    checkAnswer,questions,currentIndex,finished,score,nextQuestion,resetQuiz
  }}
  >
  {children}
  </QuizContext.Provider>
  )
}

export const useQuiz=()=>useContext(QuizContext)