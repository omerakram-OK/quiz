import { Link } from "react-router-dom";
import useQuestionStore from "../../store/zustand";

function Navbar() {
  const { auth, logoutUser } = useQuestionStore();

  return (
    <nav className="w-full bg-white text-neutral-900 px-5 md:px-10 flex items-center justify-between py-5 text-sm border-b-slate-200 border shadow-md">
    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-1">
      <img src="/quiz.jpg" alt="GSMC Quiz Logo" className="h-10" />
    </h1>
    <div className="space-x-5">
      {!auth?.email ? (
        <>
          <Link
            className="py-2 px-5 text-[#42bcfb] font-semibold border rounded-full border-[#42bcfb] hover:bg-[#42bcfb] hover:text-white transition-colors"
            to={"/login"}
          >
            Login
          </Link>
          <Link
            className="py-2 px-5 text-neutral-50 font-semibold rounded-full bg-[#42bcfb] hover:bg-[#004d6d] transition-colors"
            to={"/register"}
          >
            Register
          </Link>
        </>
      ) : (
        <button
          className="py-2 px-5 text-neutral-50 font-semibold rounded-full bg-[#8042fba6] hover:bg-[#543f6f] transition-colors"
          onClick={logoutUser}
        >
          Logout
        </button>
      )}
    </div>
  </nav>

    // <nav className="w-full bg-transparent text-neutral-900 px-5 md:px-10 flex items-center justify-between py-5 text-sm border-b-slate-200 border">
    //   <h1 className="text-[#42bcfb] text-2xl font-bold tracking-tight flex items-center gap-1">
    //     GSMC<span className="text-[#8042fba6]"> Quiz</span>
    //   </h1>
    //   <div className="space-x-5">
    //     {!auth?.email && (
    //       <Link
    //         className="py-2 px-5 text-[#42bcfb] font-semibold border rounded-full border-[#42bcfb]"
    //         to={"/login"}
    //       >
    //         Login
    //       </Link>
    //     )}
    //     {auth?.email ? (
    //       <button
    //         className="py-2 transition px-5 text-neutral-50 font-semibold rounded-full bg-[#8042fba6]"
    //         onClick={logoutUser}
    //       >
    //         Logout
    //       </button>
    //     ) : (
    //       <Link
    //         className="py-2 transition px-5 text-neutral-50 font-semibold rounded-full bg-[#42bcfb]"
    //         to={"/register"}
    //       >
    //         Register
    //       </Link>
    //     )}
    //   </div>
    // </nav>
  );
}

export default Navbar;
