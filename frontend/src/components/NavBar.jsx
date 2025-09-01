const styles = {
  link: "hover:bg-white hover:text-slate-800 px-2 py-1 rounded-md transition-colors duration-500 z-150",
};
import { useState } from "react";
import { RiCloseLargeFill } from "react-icons/ri";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const NavBar = () => {
  const currentUser = useSelector((state) => state.currentUser.user);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="bg-slate-800 z-150 p-3 text-white selection-none sticky top-0">
      <div className=" flex justify-between items-center mx-auto container">
        <span className="text-xl md:text-3xl font-semibold">
          Iftiinshe Tech
        </span>

        {/* navbar for large screens */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <Link to="/" className={styles.link}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/blogs" className={styles.link}>
              Blogs
            </Link>
          </li>
          <li>
            <Link to="/contact" className={styles.link}>
              Contact
            </Link>
          </li>
          {!currentUser && (
            <li>
              <Link to="/signIn" className={styles.link}>
                SignIn
              </Link>
            </li>
          )}
          {currentUser && (
            <li>
              <Link to="/Dashboard" className={styles.link}>
                Dashboard
              </Link>
            </li>
          )}
        </ul>
        {/* toggle menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden"
        >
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
            <Link to="/" className={`${styles.link} block`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/blogs" className={`${styles.link} block`}>
              Blogs
            </Link>
          </li>
          <li>
            <Link to="/contact" className={`${styles.link} block`}>
              Contact
            </Link>
          </li>
          {!currentUser && (
            <li>
              <Link to="/signIn" className={`${styles.link} block`}>
                SignIn
              </Link>
            </li>
          )}
          {currentUser && (
            <li>
              <Link to="/Dashboard" className={`${styles.link} block`}>
                Dashboard
              </Link>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
};

export default NavBar;
