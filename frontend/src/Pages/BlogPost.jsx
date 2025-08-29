import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import moment from 'moment'
const BlogPost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  useEffect(() => {
    const fetchPost = async () => {
      const res = await fetch(`/api/post/${id}`);
      const data = await res.json();
      setPost(data);
    };
    fetchPost();
  }, [id]);
  if (!post) return <h1>Loading...</h1>;
  return (
    <div>
      <NavBar />
      <div className="container max-w-3xl mx-auto overflow-hidden my-10 px-7">
        <span className="bg-slate-700 text-white text-lg font-semibold px-2 py-1 rounded">{post.category&&post.category}</span>
        <h2 className="text-3xl font-bold text-slate-800 mt-2 hover:text-slate-900 transition-all">{post.title&&post.title}</h2>
        <p className=" text-lg text-slate-500 gap-10 mt-2">
          <span> {post.author.fullname&&post.author.fullname}</span>
          &nbsp;
          <span>{moment(post.createdAt).format("MMMM,DD YYY")}</span>
        </p>
        <img className="w-full rounded shadow my-4" src={post.image&&post.image} alt="" />
        <div className="prose prose-slate max-w-none leading-5" dangerouslySetInnerHTML={{__html:post.content}}></div>
      </div>
      <Footer />
    </div>
  );
};

export default BlogPost;
