import { Link, Form } from "react-router-dom";
import spinner from "../../assets/spinner.svg";

function LoginForm({ loading }) {
  return (
    <>

<Form
  className="flex flex-col max-w-[420px] mx-auto py-10 px-6 bg-white rounded-xl shadow-lg"
  action="/login"
  method="post"
>
  {/* Heading */}
  <h1 className="text-[#42bcfb] text-3xl font-bold tracking-tight mb-4 text-center">
    GSMC<span className="text-[#8042fba6]"> Quiz</span>
  </h1>
  
  {/* Description */}
  <p className="text-neutral-600 text-sm mb-8 text-center">
    Sign in to access personalized quizzes and track your learning progress.
  </p>

  {/* Email Field */}
  <label
    className="text-xs md:text-sm text-neutral-600 font-semibold mb-2"
    htmlFor="email"
  >
    Email
  </label>
  <input
    type="email"
    autoComplete="off"
    name="email"
    placeholder="Enter your email"
    className="bg-neutral-50 ring-[1px] ring-gray-200 rounded-lg p-3 placeholder:text-gray-300 text-xs md:text-sm focus:border-none placeholder:text-xs md:placeholder:text-sm focus:outline-none focus:ring-[1px] focus:ring-[#42bcfb] mb-5"
  />

  {/* Password Field */}
  <label
    className="text-xs md:text-sm text-neutral-600 font-semibold mb-2"
    htmlFor="password"
  >
    Password
  </label>
  <input
    type="password"
    className="bg-neutral-50 ring-[1px] ring-gray-200 rounded-lg p-3 placeholder:text-gray-300 text-xs md:text-sm focus:border-none placeholder:text-xs md:placeholder:text-sm focus:outline-none focus:ring-[1px] focus:ring-[#42bcfb] mb-5"
    name="password"
    placeholder="Enter your password"
  />

  {/* Sign In Button */}
  <button
    disabled={loading}
    className={`flex rounded-full ${!loading
      ? "bg-[#42bcfb] hover:bg-neutral-50 hover:text-[#42bcfb] active:bg-[#42bcfb]/90"
      : "bg-[#42bcfb]/70 cursor-not-allowed"
    } p-3 justify-center font-semibold md:font-bold text-base md:text-lg text-center mt-6 transition text-white`}
    type="submit"
  >
    {loading ? (
      <div className="flex items-center">
        <img
          src={spinner}
          alt="spinner"
          className="w-6 h-6 object-contain mr-2 animate-spin"
        />
        <p className="text-neutral-50/80 text-sm font-normal">
          Loading...
        </p>
      </div>
    ) : (
      <span>Sign In</span>
    )}
  </button>

  {/* Sign Up Link */}
  <p className="text-gray-600 text-xs font-semibold mt-4 text-center">
    Don't have an account?{" "}
    <Link className="ml-2 text-[#42bcfb]" to={"/register"}>
      Sign Up
    </Link>
  </p>
</Form>

    {/* <Form 
  className="flex flex-col max-w-[420px] mx-auto py-10"
  action="/login"
  method="post"
>
  <h1 className="text-[#42bcfb] text-3xl font-bold tracking-tight flex justify-center items-center gap-1 mb-8">
    GSMC<span className="text-[#8042fba6]"> Quiz</span>
  </h1>

  <label
    className="text-xs md:text-sm text-neutral-600 font-semibold mb-2"
    htmlFor="email"
  >
    Email
  </label>
  <input
    type="email"
    autoComplete="off"
    name="email"
    placeholder="Enter your email"
    className="bg-neutral-50 ring-[1px] ring-gray-200 rounded-lg p-2 md:p-3 placeholder:text-gray-300 text-xs md:text-sm focus:border-none placeholder:text-xs md:placeholder:text-sm focus:outline-none focus:ring-[1px] focus:ring-[#42bcfb]"
  />{" "}
  <br />

  <div className="flex justify-between items-center mb-2">
    <label
      className="text-xs md:text-sm text-neutral-600 font-semibold"
      htmlFor="password"
    >
      Password
    </label>
  </div>
  <input
    type="password"
    className="bg-neutral-50 ring-[1px] ring-gray-200 rounded-lg p-2 md:p-3 placeholder:text-gray-300 text-xs md:text-sm focus:border-none placeholder:text-xs md:placeholder:text-sm focus:outline-none focus:ring-[1px] focus:ring-[#42bcfb]"
    name="password"
    placeholder="Enter your password"
  />
  <br />

  <button
    disabled={loading}
    className={`flex rounded-full ${!loading
      ? "bg-[#42bcfb] hover:bg-neutral-50 hover:text-[#42bcfb]"
      : "bg-[#42bcfb]/70 cursor-not-allowed"
    }  p-1 justify-center font-semibold md:font-bold text-base md:text-lg text-center mb-3 transition text-white`}
    type="submit"
  >
    {loading ? (
      <div className="flex items-center">
        <img
          src={spinner}
          alt="spinner"
          className="w-6 h-6 object-contain mr-2 animate-spin"
        />
        <p className="text-neutral-50/80 text-sm font-normal">
          Loading...
        </p>
      </div>
    ) : (
      <span>Sign In</span>
    )}
  </button>

  <p className="text-gray-600 text-xs font-semibold mt-3">
    Don't have an account? 
    <Link className="ml-2 text-[#42bcfb]" to={"/register"}>
      Sign Up
    </Link>
  </p>
</Form> */}

      {/* <Form
        className="flex flex-col max-w-[420px] mx-auto"
        action="/login"
        method="post"
      >
        <h1 className="font-bold text-lg text-neutral-900 mb-5">
          Login to Your Account
        </h1>
        <label
          className="text-xs md:text-sm text-neutral-600 font-semibold mb-2"
          htmlFor="email"
        >
          Email
        </label>
        <input
          type="email"
          autoComplete="off"
          name="email"
          placeholder="Enter your email"
          className="bg-neutral-50 ring-[1px] ring-gray-200 rounded-lg p-2 md:p-3 placeholder:text-gray-300 text-xs md:text-sm focus:border-none placeholder:text-xs md:placeholder:text-sm focus:outline-none focus:ring-[1px] focus:ring-[#42bcfb]"
        />{" "}
        <br />
        <div className="flex justify-between items-center mb-2">
          <label
            className="text-xs md:text-sm text-neutral-600 font-semibold"
            htmlFor="password"
          >
            Password
          </label>
        </div>
        <input
          type="password"
          className="bg-neutral-50 ring-[1px] ring-gray-200 rounded-lg p-2 md:p-3 placeholder:text-gray-300 text-xs md:text-sm focus:border-none placeholder:text-xs md:placeholder:text-sm focus:outline-none focus:ring-[1px] focus:ring-[#42bcfb]"
          name="password"
          placeholder="Enter your password"
        />
        <br />
        <button
          disabled={loading}
          className={`flex rounded-full ${!loading
              ? "bg-[#42bcfb] hover:bg-neutral-50 hover:text-[#42bcfb]"
              : "bg-[#42bcfb]/70 cursor-not-allowed"
            }  p-1 justify-center font-semibold md:font-bold text-base md:text-lg text-center  mb-3 transition text-white`}
          type="submit"
        >
          {loading ? (
            <div className="flex items-center">
              <img
                src={spinner}
                alt="spinner"
                className="w-6 h-6 object-contain mr-2 animate-spin"
              />
              <p className="text-neutral-50/80 text-sm font-normal">
                Loading...
              </p>
            </div>
          ) : (
            <span>Sign In</span>
          )}
        </button>
        <p className="text-gray-600 text-xs font-semibold mt-3">
          Don't have account ?
          <Link className="ml-2 text-[#42bcfb]" to={"/register"}>
            Sign Up
          </Link>{" "}
        </p>
      </Form> */}
    </>
  );
}

export default LoginForm;
