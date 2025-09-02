import mongoose from "mongoose";

const VideoMetaSchema = new mongoose.Schema({
  platform: { type: String, required: true, unique: true },
  prev_video_count: { type: Number, default: 0 },
  last_checked_at: { type: Date, default: Date.now },
});

const VideoMeta = mongoose.model("VideoMeta", VideoMetaSchema);

export default VideoMeta;
