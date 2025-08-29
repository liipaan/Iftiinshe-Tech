import moment from "moment";
import { Link } from "react-router-dom";
const BlogCard = ({ blog }) => {
  return (
    <Link
      to={`/blogs/${blog._id}`}
      className="p-4 border border-gray-300 rounded-lg hover:border-slate-400 hover:-translate-y-1 transition-all cursor-pointer duration-200"
    >
      <img
        className="rounded-lg w-full mb-3"
        src={blog.image && blog.image}
        alt=""
      />
      <span className="bg-slate-600 text-white px-2 py-1 rounded font-semibold">
        {blog.category}
      </span>
      <h3 className="text-lg md:text-xl font-bold text-slate-700 mt-2 hover:text-blue-600">
        {blog.title}
      </h3>
      <p className="text-md font-semibold text-slate-500 flex justify-between mt-2">
        <span>Author:{blog.author&&blog.author.fullname}</span>
        <span>{moment(blog.createdAt).format("DD-MMM-YYYY")}</span>
      </p>
    </Link>
  );
};

export default BlogCard;
