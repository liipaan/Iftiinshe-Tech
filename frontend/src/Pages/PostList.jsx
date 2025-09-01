import { BiDotsVerticalRounded } from "react-icons/bi";
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import moment from "moment";
const PostList = () => {
  const currentUser = useSelector((state) => state.currentUser.user);
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const fetchPosts = () => {
      fetch(`/api/post/user/${currentUser.username}`)
        .then((res) => res.json())
        .then((data) => setPosts(data));
    };
    fetchPosts();
  }, [currentUser]);

  //delete post
  const deletePost = (id) => {
    fetch(`/api/post/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => {
        setPosts(posts.filter((post) => post._id !== id));
      });
  };
  if (posts.length < 1) return <h1>loading</h1>;
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-600 hidden md:block">
        Blog Posts
      </h2>

      <div className="space-y-4">
        {/* post item */}

        {/* post lists */}
        {posts.map((post) => (
          <div
            key={post._id}
            className="p-4 border-r border-l border-blue-900 flex items-center gap-4 justify-between hover:bg-slate-50 transition-colors"
          >
            <div className="flex-1">
              <h3 className="text-xl font-semibold">{post.title}</h3>
              <p className="text-slate-700">
                Published On {moment(post.createdAt).format("DD-MM-YYYY")}
              </p>
            </div>
            {/* desktop action button */}
            <div className="hidden md:flex gap-2">
              <Link
                to={`/dashboard/edit-post/${post._id}`}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <FiEdit size={20} className="text-slate-600" />
              </Link>
              <button
                onClick={() => deletePost(post._id)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <FaRegTrashAlt size={20} className="text-red-900" />
              </button>
            </div>
            {/* mobile action buttons  */}
            <div className="relative md:hidden group">
              <button className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                <BiDotsVerticalRounded size={24} />
              </button>
              <div className="hidden group-hover:flex absolute top-8 right-0 flex-col gap-2 bg-white border-slate-200 rounded-lg shadow-lg p-2 w-32">
                <Link
                  to={`/dashboard/edit-post/${post._id}`}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md  "
                >
                  <FaEdit />
                  Edit
                </Link>
                <button
                  onClick={() => deletePost(post._id)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md text-red-900"
                >
                  <FaRegTrashAlt />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
