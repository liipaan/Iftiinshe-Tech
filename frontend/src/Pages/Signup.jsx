import { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { IoMailOutline } from "react-icons/io5";
import { TbLockPassword } from "react-icons/tb";
import { Link } from "react-router-dom";
import Input from "../components/Input";
import { FaUser } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { register } from "../Redux/api/userSlice";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
const SignUp = () => {
  const [isPasswordHidden, setIsPasswordHidden] = useState(false);
  const[formData,setFormData]=useState({
    fullname:"",
    username:"",
    email:"",
    password:""
  })
  const dispatch=useDispatch()
  const handleSubmit=(e)=>{
e.preventDefault()
   dispatch(register(formData))
  }
  return (
    <>
    <NavBar/>
    <div className="container mx-auto gap-4 max-w-4xl overflow-hidden p-4 flex flex-col md:flex-row items-center justify-around py-20 ">
      {/* left or top */}
      <div className="flex-1">
        <h1 className="text-4xl font-bold text-center text-slate-800 md:text-left">
          Welcome
        </h1>
        <p className="text-xl my-2 text-center md:text-left text-slate-700">
          Please fill your details in to the form
        </p>
      </div>
      {/* right bottom */}
      <div className="flex-1">
        <h2 className="text-2xl font-semibold text-slate-700 text-center mb-2">SignUp</h2>
        <form onSubmit={handleSubmit} className="text-xl flex flex-col gap-5 text-slate-800 bg-slate-300 p-4 rounded-lg hover:shadow-lg">
          <Input
            label="Fullname"
            icon={<FaUser size={25} />}
            placeholder="Enter Your fullname"
            type="text"
            value={formData.fullname}
            onChange={(e)=>setFormData({...formData, fullname:e.target.value})}
          />
          <Input
            label="Username"
            icon={<FaUser size={25} />}
            placeholder="Enter Your Username"
            type="text"
             value={formData.username}
            onChange={(e)=>setFormData({...formData, username:e.target.value})}
          />
          <Input
            label="Email"
            icon={<IoMailOutline size={25} />}
            placeholder="Enter Your Email"
            type="email"
             value={formData.email}
            onChange={(e)=>setFormData({...formData, email:e.target.value})}
          />
          <Input
            label="Password"
            icon={<TbLockPassword size={25} />}
            placeholder="Enter Your Password"
            type="Password"
             value={formData.password}
            onChange={(e)=>setFormData({...formData, password:e.target.value})}
          />
          <button
            type="submit"
            className="w-full px-4 py-2 text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-500"
          >
            SignUp
          </button>
          <div >
            <p>
              Already have an account!
              <Link
                className="text-blue-800 italic cursor-pointer"
                to="/signin"
              >
                SignIn
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default SignUp;
