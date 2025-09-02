import mongoose from "mongoose";

const ContestMetaSchema = new mongoose.Schema({
  last_fetched_at: { type: Date},
});

const ContestMeta = mongoose.model("ContestMeta", ContestMetaSchema);

export default ContestMeta;
