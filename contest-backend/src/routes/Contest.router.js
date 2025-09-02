import express from "express";
import { checkJwt } from "../middlewares/auth.js";
import Contest from "../models/Contest.model.js";
import Bookmark from "../models/BookMark.model.js";

const contestRouter = express.Router();

contestRouter.get("/", checkJwt, async (req, res) => {
  const userId = req.auth.payload.sub;
  console.log(userId);
  
  try {
    const contests = await Contest.find();
    const userBookmarks = await Bookmark.find({ user_id: userId });

    const bookmarkedIds = new Set(
      userBookmarks.map((b) => b.contest_id.toString())
    );

    const contestsWithBookmarkStatus = contests.map((contest) => ({
      ...contest.toObject(),
      isBookmarked: bookmarkedIds.has(contest._id.toString()),
    }));

    res.json(contestsWithBookmarkStatus);
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error fetching contests." });
  }
});

export default contestRouter;
