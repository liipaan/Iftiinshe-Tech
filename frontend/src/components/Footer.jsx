import { Link } from "react-router-dom";
import Input from "./Input";
import { IoMailOutline } from "react-icons/io5";

const Footer = () => {
    const styles={
        link:"text-lg text-slate-700 hover:text-slate-900 hover:font-semibold transition-all"
    }
  return (
    <footer className="bg-slate-300 pt-15 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {" "}
        {/* left */}
        <div className="flex flex-col gap-2">
         <h2 className="font-semibold text-xl text-slate-800">About</h2>
         <p className="text-slate-800">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reiciendis quae, veritatis error exercitationem cupiditate </p>
         <span className="text-slate">
            <b>Email :</b>Info@iftiinshe.com
         </span>
         <span>
            <b>Phone :</b> +252097301415
         </span>
        </div>
        {/* center */}
        <div className="flex gag-10 mt-2">
        <div>
        <h1 className="font-semibold text-xl text-slate-800 mb-4">Quick Links</h1>
        <ul className="flex flex-col gap-2">
       <li>
        <Link className={styles.link} to="/">Home</Link>
       </li>
       <li>
        <Link className={styles.link} to="/blog">Blog</Link>
       </li>
       <li>
        <Link className={styles.link} to="/contact">Contact</Link>
       </li>
       <li>
        <Link className={styles.link} to="/signin">SignIn</Link>
       </li>
        </ul>
        </div>
        </div>
        {/* right */}
        <div className="bg-white m-4 rounded-lg p-6">
            <h2>Weekly NewsLetter</h2>
            <p>Get latest blogs and articles via email </p>
            <form>
               <Input label="News Letter" icon={<IoMailOutline/>}/> 
            </form>
            <button className="bg-slate-600 w-full text-white px-4 py-2 rounded-lg mt-2 cursor-pointer">Subscribe</button>
        </div>
      </div>
      <hr className="container text-slate-500 my-4 mx-auto" />
      <div className="container mx-auto flex flex-col md:flex-row md:items-center justify-between px-4">
        <h1 className="text-3xl font-semibold text-slate-600">Iftiinshe Tech</h1>
        <p className="text-lx text-slate-700">&copy; <b>Iftinshe</b>{new Date().getFullYear()} All Right Reserved</p>
        <div className="text-slate-700 text-lg flex gap-4">
        <span>Terms of use</span>|<span>Privacy and Policy</span>|<span>Cookie Policy</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
