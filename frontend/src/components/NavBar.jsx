const styles = {
  link: "hover:bg-white hover:text-slate-800 px-2 py-1 rounded-md transition-colors duration-500",
};
import { useState } from "react";
import { RiCloseLargeFill } from "react-icons/ri";
import { GiHamburgerMenu } from "react-icons/gi";
const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="bg-slate-800 p-3 text-white selection-none sticky top-0">
      <div className=" flex justify-between items-center mx-auto container">
        <span className="text-xl md:text-3xl font-semibold">
          Iftiinshe Tech
        </span>

        {/* navbar for large screens */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <a href="#" className={styles.link}>
              Home
            </a>
          </li>
          <li>
            <a href="#" className={styles.link}>
              Blogs
            </a>
          </li>
          <li>
            <a href="#" className={styles.link}>
              Contact
            </a>
          </li>
          <li>
            <a href="#" className={styles.link}>
              SignIn
            </a>
          </li>
        </ul>
        {/* toggle menu button */}
        <button onClick={()=>setIsMenuOpen(!isMenuOpen)} className="md:hidden">
           {isMenuOpen ? (
          <RiCloseLargeFill size={20} />
        ) : (
          <GiHamburgerMenu size={20} />
        )}
        </button>
       
      </div>
      {/* navbar for small screens */}
      {isMenuOpen && (
        <ul className="md:hidden flex flex-col space-y-6 mt-4 text-center">
          <li>
            <a href="#" className={`${styles.link} block`}>
              Home
            </a>
          </li>
          <li>
            <a href="#" className={`${styles.link} block`}>
              Blogs
            </a>
          </li>
          <li>
            <a href="#" className={`${styles.link} block`}>
              Contact
            </a>
          </li>
          <li>
            <a href="#" className={`${styles.link} block`}>
              SignIn
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default NavBar;
