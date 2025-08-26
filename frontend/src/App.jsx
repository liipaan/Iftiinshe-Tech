import HomePage from "./Pages/HomePage";
import NavBar from "./components/NavBar";
import { Routes, Route } from "react-router-dom";
import Contact from "./Pages/Contact";
import Blogs from "./Pages/Blog";
import BlogPost from "./Pages/BlogPost";
import SignIn from "./Pages/Signin";
import Dashboard from "./Pages/Dashboard";
import { Navigate } from "react-router-dom";
import SignUp from "./Pages/Signup";
import PostList from "./Pages/PostList";
import CreatePost from "./Pages/CreatePost";
import EditPost from "./Pages/EditPost";
import Footer from "./components/Footer";
import { useSelector } from "react-redux";

const App = () => {
  const currentUser = useSelector((state) => state.currentUser);

  return (
    <div className="font-mono">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="contact" element={<Contact />} />
        <Route path="/blogs" element={<Blogs />} />
        iHo
        <Route path="/blogs:id" element={<BlogPost />} />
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
        </Route>
      </Routes>
    </div>
  );
};

export default App;
