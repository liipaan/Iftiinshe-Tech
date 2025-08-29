import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PostGrid from "../components/PostGrid";
import BlogPost from "./BlogPost";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [limit] = useState(4);
  const [totalPosts, setTotalPosts] = useState(0);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/post?skip=${skip}&limit=${limit}`);
      const data = await res.json();
      setPosts((...prev) => [...prev, ...data.posts]);
      setTotalPosts(data.totalPosts);
      setSkip((prev) => prev + limit);
    } catch (error) {
      console.error("Failed to lead posts ", error.message);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchPosts();
  }, []);
  return (
    <>
      <NavBar />
      <div className="container mx-auto mb-10">
        <div className="py-10">
          <h1 className="text-center font-semibold text-3xl text-slate-700">
            All Blog Posts
          </h1>
        </div>
        <PostGrid posts={posts}  />
        {/* load more button */}
        {skip < totalPosts && (
          <div className="w-full flex justify-center py-4 mt-4">
            <button
              className="text-xl font-semibold text-slate-700 border py-1 px-3 rounded border-slate-900"
              onClick={fetchPosts}
              disabled={loading}
            >
              {loading ? "loading" : "Load More"}
            </button>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Blog;
