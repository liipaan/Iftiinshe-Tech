import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import PostGrid from "../components/PostGrid";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HopePage = () => {
  const [post, setPost] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch("/api/post?limit=6");
      const data = await res.json();
      setPost(data.posts[0]);
      setPosts(data.posts);
    };
    fetchPosts();
  }, []);
  return (
    <div>
      <NavBar />
      <div className="container mx-auto overflow-hidden p-4">
        <Hero post={post} />
        <h2 className="font-semibold text-slate-700 text-2xl mb-4">
          Lates Posts
        </h2>
        <PostGrid isHome={true} posts={posts} />
        <div className="w-full flex justify-center py-4 mt-4">
          <Link
          className="text-xl font-semibold text-slate-700 border py-1 px-3 rounded border-slate-900"
          to={"/blogs"}
        >
          View All Posts
        </Link>
        </div>
        
      </div>
      <Footer />
    </div>
  );
};

export default HopePage;
