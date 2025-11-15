import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  type: String,
  price: Number,
  sale: Number,
  image: String,
  video: String,
  youtubeLink: String
});

export default mongoose.model("Course", courseSchema);
