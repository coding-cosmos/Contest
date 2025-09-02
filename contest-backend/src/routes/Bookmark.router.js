import express from "express";
import { checkJwt } from "../middlewares/auth.js";
import Bookmark from "../models/BookMark.model.js";

const bookMarkRouter = express.Router();

bookMarkRouter.post("/:contestId", checkJwt, async (req, res) => {
  const userId = req.auth.payload.sub;
  console.log(userId);
  const contestId = req.params.contestId;
  console.log(contestId);
  try {
    const existingBookMark = await Bookmark.findOne({
      user_id: userId,
      contest_id: contestId,
    });

    if (existingBookMark) {
      await Bookmark.deleteOne({ user_id: userId, contest_id: contestId });
      res.json({
        success: true,
        isBookmarked: false,
        message: "Bookmark removed",
      });
    } else {
      await Bookmark.create({ user_id: userId, contest_id: contestId });
      res.json({
        success: true,
        isBookmarked: true,
        message: "Contest bookmarked",
      });
    }
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error toggling bookmark." });
  }
});

export default bookMarkRouter;
