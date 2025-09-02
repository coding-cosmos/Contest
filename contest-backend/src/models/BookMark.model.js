import mongoose from "mongoose";

const BookmarkSchema = new mongoose.Schema(
  {
    user_id: { type: String, required: true, ref: "User" },
    contest_id: { type: String, required: true, ref: "Contest" },
  },
  { timestamps: true }
);

const Bookmark = mongoose.model("Bookmark", BookmarkSchema);

export default Bookmark;
