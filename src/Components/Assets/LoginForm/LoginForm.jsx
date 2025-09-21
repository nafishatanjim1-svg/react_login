import React from 'react';
import { FaUser, FaLock } from "react-icons/fa";


const LoginForm = () => {
  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center px-4"
      style={{ backgroundImage: `url('/bg.jpg')` }} // public folder reference
    >
      <form className="w-full max-w-md bg-white/20 backdrop-blur-lg border border-white/30 shadow-md text-white rounded-lg p-8 sm:p-10">
        <h1 className="text-3xl text-center mb-8">Login</h1>

        <div className="relative mb-6 h-12">
          <input
            type="text"
            placeholder="Username"
            required
            className="w-full h-full bg-transparent border border-white/40 rounded-full pl-5 pr-12 text-white placeholder-white outline-none"
          />
          <FaUser className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-lg" />
        </div>

        <div className="relative mb-6 h-12">
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full h-full bg-transparent border border-white/40 rounded-full pl-5 pr-12 text-white placeholder-white outline-none"
          />
          <FaLock className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-lg" />
        </div>

        <div className="flex flex-col sm:flex-row justify-between text-sm mb-6 gap-2 sm:gap-0">
          <label className="flex items-center">
            <input type="checkbox" className="accent-white mr-2" />
            Remember Me
          </label>
          <a href="#" className="hover:underline">Forgot Password?</a>
        </div>

        <button
          type="submit"
          className="w-full h-12 bg-white text-gray-800 font-bold rounded-full shadow hover:shadow-lg transition duration-200"
        >
          Login
        </button>

        <div className="text-center mt-6 text-sm">
          <p>
            Don't have an account?{" "}
            <a href="#" className="font-bold hover:underline">
              Register
            </a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
