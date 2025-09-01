import { useState } from "react";
import { FaUserAlt, FaUsers } from "react-icons/fa";
import { FiChevronRight, FiHome } from "react-icons/fi";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoIceCream } from "react-icons/io5";
import { LuLogOut } from "react-icons/lu";
import { TbLogs } from "react-icons/tb";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
//import{signout} from "../redux/api/userSlice"
import { signout } from "../redux/api/userSlice";
import { useSelector } from "react-redux";
const SideBar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isOPen, setIsOpen] = useState(true);
  const logout = () => {
    dispatch(signout());
  };
  const currentUser = useSelector((state) => state.currentUser.user);
  const menuItems = [
    { name: "Dashboard", icon: FiHome, path: "/dashboard" },
    { name: "Posts", icon: TbLogs, path: "/dashboard/posts" },
    { name: "Create Post", icon: IoIceCream, path: "/dashboard/create-post" },
    { name: "Profile", icon: FaUserAlt, path: "/dashboard/profile" },
    ...(currentUser.isAdmin
      ? [{ name: "Users", icon: FaUsers, path: "/dashboard/users" }]
      : []),
    { name: "Logout", icon: LuLogOut, action: logout },
  ];
  return (
    <aside
      className={`bg-gray-800 text-white h-screen sticky top-0 ${
        isOPen ? "w-64" : "w-20"
      } duration-300 p-4 relative`}
    >
      {/* toggle button */}
      <button
        onClick={() => setIsOpen(!isOPen)}
        className="absolute -right-3 top-4 bg-gray-800 rounded-full p-1 border border-white"
      >
        <FiChevronRight
          className={`w-5 h-5 text-white transform ${isOPen && "rotate-180"}`}
        />
      </button>
      {/* LOGO */}
      <div className="flex items-center space-x-2 mb-8">
        <div className="h-8 w-8 rounded-lg flex items-center justify-center">
          <Link to="/">
            <IoMdArrowRoundBack size={25} />
          </Link>
        </div>
        {isOPen && <h1 className="text-xl font-bold">Iftiinshe Tech</h1>}
      </div>
      {/* menu items */}
      <nav>
        {menuItems.map((item, index) => (
          <div key={index}>
            <button
              onClick={() =>
                item.action ? item.action() : item.path && navigate(item.path)
              }
              className="flex items-center space-x-3 w-full p-3 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
            >
              <item.icon className="h-6 w-6" />
              {isOPen && <span>{item.name}</span>}
            </button>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default SideBar;
