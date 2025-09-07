import useQuestionStore from "../../store/zustand";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AnimateProvider from "../../components/AnimateProvider/AnimateProvider";
import Question from "../../components/Questions/Questions";
import {  completeQuiz } from '../../Services/quizes';


function Success() {
  const {
    trueAnswer,
    falseAnswer,
    resetQuestion,
    setTimeStamp,
    question: allQuestion,
  } = useQuestionStore();
  const navigate = useNavigate();
  const score = (trueAnswer * 100) / 5;
  const indxColor =
    score >= 80 ? "#10b981" : score >= 60 ? "#F59E0B" : "#dc2626";

  useEffect(() => {

    const quiz_id = allQuestion[0]["quiz_id"];
    let obj = {wrong_answers : falseAnswer, corrected_answers : trueAnswer, attempted_questions : falseAnswer+trueAnswer}
    completeQuiz(quiz_id,obj);
    console.log(allQuestion)
    setTimeStamp(0);
  }, []);

  const handleClick = () => {
    resetQuestion();
    navigate("/");
  };
  return (
    <AnimateProvider className="flex flex-col space-y-10 md:max-w-xl md:mx-auto">
      <h3 className="text-lg text-center text-neutral-900 font-bold md:text-xl">
      Here’s your score
      </h3>

      <h1
        style={{
          background: indxColor,
        }}
        className={`text-5xl font-bold mx-auto p-5 rounded-full bg-[#8042fba6] md:text-6xl text-neutral-100`}
      >
        {score}
      </h1>

      <div className="bg-white rounded-xl shadow-lg ring-[1px] ring-gray-200 p-6 md:p-8 flex flex-col space-y-4">
      <h2 className="text-[#42bcfb] text-xl font-bold text-center">Quiz Summary</h2>
      <div className="text-xs md:text-sm text-neutral-600 font-medium flex flex-col space-y-3">
        <p className="flex justify-between border-b pb-2">
          Correct Answer <span className="text-green-600 font-semibold">{trueAnswer}</span>
        </p>
        <p className="flex justify-between border-b pb-2">
          Wrong Answer <span className="text-red-600 font-semibold">{falseAnswer}</span>
        </p>
        <p className="flex justify-between">
          Answer Submitted <span className="text-purple-600 font-semibold">{trueAnswer + falseAnswer}</span>
        </p>
      </div>
    </div>

      <button
        onClick={handleClick}
        className="grid place-items-center text-neutral-50 bg-[#42bcfb] rounded-full py-2 hover:text-neutral-50 text-sm font-semibold"
      >
        Back to dashboard
      </button>

      {/* Summary */}
      <h3 className="text-center text-neutral-600 font-semibold md:text-lg pt-[100px]">
        Answer
      </h3>
      {allQuestion.map((question, i) => (
  <div key={i} className="bg-white rounded-xl shadow-lg ring-[1px] ring-gray-200 p-4 md:p-6">
    <Question
      singleQuestion={question}
      id={i + 1}
      summary={true}
      trueAnswer={question.correct_answer}
    />
  </div>
))}
    </AnimateProvider>
  );
}

export default Success;
