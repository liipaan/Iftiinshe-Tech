import { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { IoMailOutline } from "react-icons/io5";
import { TbLockPassword } from "react-icons/tb";
import { Link } from "react-router-dom";
import Input from "../components/Input";
import { FaUser } from "react-icons/fa";
const SignIn = () => {
  const [ isPasswordHidden,setIsPasswordHidden ] = useState(false);
  return (
    <div className="container mx-auto gap-4 max-w-4xl overflow-hidden p-4 flex flex-col md:flex-row items-center justify-around py-20 ">
      {/* left or top */}
      <div className="flex-1">
        <h1 className="text-4xl font-bold text-center text-slate-800 md:text-left">
          Welcome Back
        </h1>
        <p className="text-xl my-2 text-center md:text-left text-slate-700">
          Please enter your username and password to login
        </p>
      </div>

      {/* right bottom */}
      <div className="flex-1">
        <h2 className="text-2xl font-semibold text-slate-700">SignIn</h2>
        <form className="text-xl flex flex-col gap-5 text-slate-800 bg-slate-300 p-4 rounded-lg hover:shadow-lg hover:translate-y-1 duration-500">
         <Input label="Username"placeholder="Enter your username" icon={<FaUser />}/>
         <Input label="Password" icon={<TbLockPassword/>} placeholder="Enter Your Password" type="Password" />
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
