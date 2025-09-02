import mongoose from "mongoose";

const ContestSchema = new mongoose.Schema({
  platform:{type:String,requied:true},
  title: { type: String, required: true,unique:true },
  start_date: { type: Date, required: true },
  contest_link: { type: String, requierd: true },
  solution_link: { type: String, default: null },
});

const Contest = mongoose.model("Contest", ContestSchema);

export default Contest;
