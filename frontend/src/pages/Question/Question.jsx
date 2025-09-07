import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import useQuestionStore from "../../store/zustand";
import AnimateProvider from "../../components/AnimateProvider/AnimateProvider";
import { startQuizWithCounter } from '../../Services/quizes';

function Question() {
  const { fetchQuestion, question: questionData } = useQuestionStore();
  const { search } = useLocation();
  const navigate = useNavigate();

  const extractedId = search.substring(1).split("/")[0]; 


  useEffect(() => {
if (!questionData.length) {

  
      console.log("questionData", questionData);
      console.log("search", search);
      fetchQuestion(search);
    }
  }, [questionData]);

  if (!questionData.length) return <p>Loading...</p>;

  return (
    <AnimateProvider className="max-w-xl mx-auto p-5 rounded-[10px] shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)]">
  <h1 className="text-base md:text-lg font-semibold mb-5 text-[#42bcfb]">
    Quiz Breakdown
  </h1>

  <div className="flex flex-col text-gray-900 space-y-3 text-xs md:text-sm">
    <div className="flex space-x-5">
      <p className="min-w-[170px]">Number of questions </p>
      <p className="font-bold">{questionData.length}</p>
    </div>

    <div className="flex space-x-5">
      <p className="min-w-[170px]">Standard </p>
      <p className="font-bold text-[#42bcfb]">{questionData[0].standard}</p>
    </div>

    <div className="flex space-x-5">
      <p className="min-w-[170px] ">Difficulty</p>
      <p className="font-bold capitalize text-lime-600">
        {questionData[0].difficulty}
      </p>
    </div>

    <div className="flex space-x-5">
      <p className="min-w-[170px]">Time </p>
      <p className="font-bold">3 mins.</p>
    </div>
  </div>

  <button
    disabled={!questionData}
    onClick={() => {
      startQuizWithCounter(extractedId);
      navigate(`/question/1`);
    }}
    className="flex w-full rounded-full bg-[#42bcfb] cursor-pointer disabled:bg-[#42bcfb]/50 disabled:cursor-not-allowed p-1 justify-center font-semibold md:font-bold text-base md:text-lg text-center mt-10 text-white hover:bg-[#42bcfb]"
  >
    Start
  </button>
</AnimateProvider>

    // <AnimateProvider className="max-w-xl mx-auto ">
    //   <h1 className="text-base md:text-lg font-semibold mb-5 text-[#42bcfb]">
    //   Quiz Breakdown
    //   </h1>

    //   <div className="flex flex-col text-gray-900 space-y-3 text-xs md:text-sm">
    //     <div className="flex space-x-5">
    //       <p className="min-w-[170px]">Number of questions </p>
    //       <p className="font-bold">{questionData.length}</p>
    //     </div>

    //     <div className="flex space-x-5">
    //       <p className="min-w-[170px]">Category </p>
    //       <p className="font-bold text-[#42bcfb]">{questionData[0].category}</p>
    //     </div>

    //     <div className="flex space-x-5">
    //       <p className="min-w-[170px] ">Difficulty</p>
    //       <p className="font-bold capitalize text-lime-600">
    //         {questionData[0].difficulty}
    //       </p>
    //     </div>

    //     <div className="flex space-x-5">
    //       <p className="min-w-[170px]">Time </p>
    //       <p className="font-bold">3 mins.</p>
    //     </div>
    //   </div>

    //   <button
    //     disabled={!questionData}
    //     onClick={() => {
    //       navigate(`/question/1`);
    //     }}
    //     className="flex w-full rounded-full bg-[#42bcfb] cursor-pointer disabled:bg-[#42bcfb]/50 disabled:cursor-not-allowed p-1 justify-center font-semibold md:font-bold text-base md:text-lg text-center mt-10 text-white hover:bg-[#42bcfb]"
    //   >
    //     Start
    //   </button>
    // </AnimateProvider>
  );
}

export default Question;
