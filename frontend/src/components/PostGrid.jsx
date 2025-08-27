import BlogCard from "./BlogCard";

const PostGrid = ({ isHome, posts }) => {
  return (
    <>
      <div className="grid grid-cols-1 -z-10 md:grid-cols-2 lg:grid-cols-3 gap-3">
           {posts.map((blogPost) => (
          <BlogCard blog={blogPost} key={blogPost._id}/>
        ))}
      </div>
    </>
  );
};

export default PostGrid;
