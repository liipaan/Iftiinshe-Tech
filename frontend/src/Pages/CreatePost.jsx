import { useRef, useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import{useNavigate} from "react-router-dom"
const CreatePost = () => {

  const [image, setImage] = useState(null);
  const [formdata, setFormdata] = useState({
    title:"",
    content:"",
    category:"",
    image: "",
  });
  const navigate=useNavigate()
  console.log(formdata)
  const fileInputRef = useRef(null);
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result);
        setFormdata((prev) => ({
          ...prev,
          image: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSubmit=async(e)=>{
    e.preventDefault()
    const res=await fetch("/api/post/create",{
      method:"POST",
      headers:{
        "Content-type":"application/json"
      },
      body:JSON.stringify(formdata)
    })
    const data=await res.json()
    navigate(`/blogs/${data._id}`)
  }
  return (
    <div className="p-4 flex-1 max-w-4xl mx-auto">
      {/* header */}
      <div className="mb-8 space-y-2">
        <h2 className="text-2xl font-semibold text-slate-600 md:block">
          Your Blog Post
        </h2>
        <p className="text-base text-slate-700">
          Create a new blog post to with your readers
        </p>
      </div>

      {/* form  create */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* title input */}
        <div className="space-y-2">
          <label className="block  font-medium text-gray-700" htmlFor="title">
            Title:
          </label>
          <input
          onChange={(e)=>setFormdata({...formdata,title:e.target.value})}
          value={formdata.title}
            type="text"
            className="w-full px-4 py-2 text-base border border-slate-300 rounded-md focus:ring-2 focus:outline-0 focus:border-slate-500"
            placeholder="Enter your post title"
          />
        </div>
        {/* category input */}
        <div className="space-y-2">
          <label className="block font-medium text-gray-700" htmlFor="category">
            Category:
          </label>
          <input
          onChange={(e)=>setFormdata({...formdata,category:e.target.value})}
          value={formdata.category}
            type="text"
            className="w-full px-4 py-2 text-base border border-slate-300 rounded-md focus:ring-2 focus:outline-0 focus:border-slate-500"
            placeholder="Eg. Tech,Cyper ,programming"
          />
        </div>
        {/* featured image */}
        <div className="space-y-2">
          <label className="block font-medium text-gray-700" htmlFor="file">
            Featured Image:
          </label>
          <div>
            <input
              onChange={handleImageChange}
              className="hidden"
              type="file"
              id="file"
              accept="image/*"
              ref={fileInputRef}
            />
            <img
              onClick={() => fileInputRef.current.click()}
              className="h-[200px]"
              src={
                image
                  ? image
                  : `https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png`
              }
              alt=""
            />
          </div>
        </div>
        {/* category input */}
        <div className="space-y-2">
          <label className="block font-medium text-gray-700" htmlFor="category">
            Blog Content:
          </label>
          <ReactQuill
          onChange={(content)=>setFormdata({...formdata,content})}
          value={formdata.content}
          theme="snow"
            className="mb-12 "
            placeholder="Start writing your blog post.."
          />
        </div>
        <button className="w-full md:w-1/2 px-6 py-3 text-white bg-slate-600 rounded-md hover:bg-slate-700 transition-colors md:self-center">
          Publish
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
