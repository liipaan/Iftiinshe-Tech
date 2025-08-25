import { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { IoMailOutline } from "react-icons/io5";
import { TbLockPassword } from "react-icons/tb";
import { Link } from "react-router-dom";

const SignIn = () => {
  const [ isPasswordHidden,setIsPasswordHidden ] = useState(false);
  return (
    <div className="container mx-auto max-w-4xl overflow-hidden p-4 flex flex-col md:flex-row items-center justify-around py-20 ">
      {/* left or top */}
      <div>
        <h1 className="text-4xl font-bold text-center text-slate-800 md:text-left">
          Welcome Back
        </h1>
        <p className="text-xl my-2 text-center md:text-left text-slate-700">
          Please enter your username and password to login
        </p>
      </div>

      {/* right bottom */}
      <div>
        <h2 className="text-2xl font-semibold text-slate-700">SignIn</h2>
        <form className="text-xl flex flex-col gap-5 text-slate-800">
          <div>
            <label className="block my-2">Username:</label>
            <div className="flex items-center border border-slate-400 rounded px-4">
              <IoMailOutline size={25} className="h" />
              <input
                type="text"
                className="w-full bg-transparent p-2 outline-none"
                placeholder="Enter Your Username"
              />
            </div>
          </div>
          <div>
            <label className="block my-2">Password:</label>
            <div className="flex items-center border border-slate-400 rounded px-4">
              <TbLockPassword size={25} className="h" />
              <input
                type={isPasswordHidden?"password": "text"}
                className="w-full bg-transparent p-2 outline-none"
                placeholder=" Enter Your Password"
              />
              <span onClick={()=>setIsPasswordHidden(!isPasswordHidden)}>
                {isPasswordHidden ? (
                  <IoMdEye size={25} />
                ) : (
                  <IoMdEyeOff size={25} />
                )}
              </span>
            </div>
          </div>
          <button type="submit" className="w-full px-4 py-2 text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-500">SignIn</button>
          <div>
            <p>Don't have an account!<Link className="text-blue-800 italic cursor-pointer" to="/signup">Create new account</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
