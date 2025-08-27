import { useEffect, useState } from "react";
import Footer from "../components/Footer"
import NavBar from "../components/NavBar"
import PostGrid from "../components/PostGrid"

const Blog = () => {
    const [posts, setPosts] = useState([]);
  
    useEffect(() => {
      const fetchPosts = async () => {
        const res = await fetch("/api/post?limit=12");
        const data = await res.json();
        setPosts(data);
      };
      fetchPosts();
    }, []);
  return (
    <>
    <NavBar/>
    <div className="container mx-auto mb-10">
      <div className="py-10">
        <h1 className="text-center font-semibold text-3xl text-slate-700">All Blog Posts</h1>
      </div>
     <PostGrid posts={posts} />
     </div>
    <Footer/>
     
    </>
  )
}

export default Blog
