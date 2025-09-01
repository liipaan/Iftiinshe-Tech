import HomePage from "./Pages/HomePage";
import NavBar from "./components/NavBar";
import { Routes, Route } from "react-router-dom";
import Contact from "./Pages/Contact";
import Blog from "./Pages/Blog";
import BlogPost from "./Pages/BlogPost";
import SignIn from "./Pages/Signin";
import Dashboard from "./Pages/dashboard/Dashboard";
import { Navigate } from "react-router-dom";
import SignUp from "./Pages/Signup";
import PostList from "./Pages/PostList";
import CreatePost from "./Pages/dashboard/CreatePost";
import EditPost from "./Pages/dashboard/EditPost";
import Footer from "./components/Footer";
import { useSelector } from "react-redux";
import Profile from "./Pages/dashboard/Profile";
import Users from "./Pages/dashboard/Users";
const App = () => {
  const currentUser = useSelector((state) => state.currentUser.user);

  return (
    <div className="font-mono">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="contact" element={<Contact />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/blogs/:id" element={<BlogPost />} />
        <Route
          path="/signin"
          element={currentUser ? <Navigate to="/Dashboard" /> : <SignIn />}
        />
        <Route
          path="/signup"
          element={currentUser ? <Navigate to="/Dashboard" /> : <SignUp />}
        />
        <Route
          path="/dashboard"
          element={currentUser ? <Dashboard /> : <Navigate to="/signin" />}
        >
          <Route index element={<Navigate to="posts" replace />} />
          <Route path="posts" element={<PostList />} />
          <Route path="create-post" element={<CreatePost />} />
          <Route path="edit-post/:id" element={<EditPost />} />
          <Route path="profile" element={<Profile />} />

          <Route
            path="users"
            element={currentUser?.isAdmin ? <Users /> : <Navigate to="/" />}
          />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
