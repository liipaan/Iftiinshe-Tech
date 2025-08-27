import { useEffect, useState } from "react";
import moment from "moment";
const Hero = ({post}) => {
 
  if (!post) {
    return <h1>Loading</h1>;
  }
  return (
    <section className="relative h-120 md:h-150 -z-10">
      <img
        className="w-full h-100 md:h-120 rounded-xl object-cover"
        src={post.image && post.image}
        alt=""
      />
      <div className="flex flex-col items-start gap-2 bg-white w-96 md:w-1/2 rounded shadow p-5 absolute left-10 bottom-10 ">
        <span className="bg-slate-700 text-white px-2 rounded">{post.category && post.category}</span>
        <div className="font-bold text-2xl text-slate-700">{post.title && post.title}</div>
        <div className="flex justify-between text-slate-700">
          <span >By: {post.author.fullname && post.author.fullname}</span>&nbsp;
          <span>{moment(post.createdAt).format("MMMM DD, YYYY")}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
