import User from "../models/user.model.js";
import Post from "../models/post.model.js";
import { v2 as cloudinary } from "cloudinary";
import { Query } from "mongoose";
//create post
export const createPost = async (req, res) => {
  try {
    //1. destructuring post content from request body
    const { content, title, category } = req.body;
    let { image } = req.body;
    //2.get authenticated user Id and convert to string
    const userId = req.user._id.toString();
    //3.verify user to exist in database
    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ error: "you are not Authenticated" });
    }
    //4.validate post contact  and image requirement
    if (!content && !image) {
      return res
        .status(400)
        .json({ error: "Post must contain both content and image" });
    }
    //handle image uploading
    if (image) {
      const uploadedImage = await cloudinary.uploader.upload(image);
      image = uploadedImage.secure_url;
    }
    //create new post
    const newPost = new Post({
      content,
      title,
      category,
      author: userId,
      image,
    });
    //let's save the post
    await newPost.save();
    //return create post
    res.status(201).json(newPost);
  } catch (error) {
    console.error(`Error in create post controller:${error.message}`);
    return res.status(500).json({ Error: "Internal server error" });
  }
};
//get All post
export const getAllPost = async (req, res) => {
  try {
    //1.get all posts
    //get limit from the query parameters
    const limit = parseInt(req.query.limit) || 6;
    const skip = parseInt(req.query.skip) || 0;
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate({ path: "author", select: "-password" });
    //check result
    if (posts.length === 0) {
      return res.status(200).json([]);
    }
    const totalPosts=await Post.countDocuments()
    //return posts
    return res.status(200).json({posts,skip,limit,totalPosts});
  } catch (error) {
    console.error(`Error in getAll post controller:${error.message}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};
//get post
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate({
      path: "author",
      select: "-password",
    });
    if (!post) {
      return res.status(404).json({ error: " Post not found" });
    }
    return res.status(200).json(post);
  } catch (error) {
    console.error(`Error in get by id post controller:${error.message}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};
//update post
export const updatePost = async (req, res) => {
  try {
    //get post id
    const { id } = req.params;
    //get new content for the post
    const { content, title, category } = req.body;
    let { image } = req.body;

    //get user authenticated
    const userId = req.user._id.toString();

    //the find post by id
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    //check if the authenticated user is the author of  post
    if (post.author.toString() !== userId) {
      return res
        .status(403)
        .json({ error: "Unauthorized to update  this post" });
    }
    //validate update: at least one field must be provided
    if (!content && !title && !category && !image) {
      return res
        .status(400)
        .json({ error: "At least one field must be update" });
    }
    //new image upload
    if (image && image !== post.image) {
      const uploadedImage = await cloudinary.uploader.upload(image);
      image = uploadedImage.secure_url;
    }
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, content, category, image },
      { new: true, runValidators: true }
    );
    return res.status(200).json(updatePost);
  } catch (error) {
    console.error(`Error in update post controller:${error.message}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};
//delete post
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    if (post.author.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ error: "Unauthorized to delete this post" });
    }
    //let's delete post image from cloudinary
    if (post.image) {
      const imageId = post.image.split("/").pop().split(".")[0];
      await cloudinary.uploader.destroy(imageId);
    }

    await Post.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Delete post was successfully" });
  } catch (error) {
    console.error(`Error in delete post controller:${error.message}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};
//get user post
export const getUserPost = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const posts = await Post.find({ author: user._id })
      .sort({ createdAt: -1 })
      .populate({ path: "author", select: "-password" });
    res.status(200).json(posts);
  } catch (error) {
    console.error(`Error in getUsers post controller:${error.message}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};
