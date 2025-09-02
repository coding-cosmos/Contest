import cron from "node-cron";
import { getContests } from "../utils/contests.js";
import { getVideos } from "../utils/youtube.js";
import VideoMeta from "../models/VideoMeta.model.js";
import Contest from "../models/Contest.model.js";
import ContestMeta from "../models/ContestMeta.model.js";


function getTitleString(title) {
  const contestName = title.split("|")[0].trim();

  let match;

  // Codeforces: Round <number>
  match = contestName.match(/(Round|Global Round|Div\.\s*\d+)\s*(\d+)/i);
  if (match) return `Round ${match[2]}`;

  // CodeChef: Starters <number>
  match = contestName.match(/(Starters|Cook-Off|LunchTime)\s*(\d+)/i);
  if (match) return `Starters ${match[2]}`;

  // LeetCode: Weekly Contest <number> or Biweekly Contest <number>
  match = contestName.match(/(Weekly Contest|Biweekly Contest)\s*(\d+)/i);
  if (match) return `${match[1]} ${match[2]}`;

  return null;
}

async function updatePrevVideosCount(platform, currCount) {
  // Update meta data for the platform
  console.log(`Updating metadata for platform ${platform}`);
  const platformMetaData = await VideoMeta.findOne({
    platform,
  });
  platformMetaData.prev_video_count = currCount;
  await platformMetaData.save();
  console.log("Done updating metadata");
}

async function fetchPrevVideosCount() {
  // Get meta data
  console.log("Fetching meta data...");
  const platformsMetaData = await VideoMeta.find();

  // Get prev video counts
  let prevVideoCounts = [0, 0, 0];
  platformsMetaData.forEach((data) => {
    const count = data.prev_video_count;
    if (data.platform == "codeforces") {
      prevVideoCounts[0] = count;
    } else if (data.platform == "codechef") {
      prevVideoCounts[1] = count;
    } else if (data.platform == "leetcode") {
      prevVideoCounts[2] = count;
    }
  });
  console.log("Done Fetching.");
  return prevVideoCounts;
}

async function updateContestSolLink(platform, titleString, link) {
  // Search for contest with title
  const contest = await Contest.findOne({
    platform: platform,
    title: { $regex: titleString, $options: "i" },
    solution_link: null,
  });

  if (contest) {
    console.log(`Update link for ${contest.title}`);
    contest.solution_link = link;
    await contest.save();
  } else {
    console.log(`No contest, ${titleString}`);
  }
}

async function fetchPlaylists() {
  console.log("Fetching Videos...");
  const playlists = await Promise.all([
    getVideos("codeforces"),
    getVideos("codechef"),
    getVideos("leetcode"),
  ]);
  console.log("Done Fetching.");
  return playlists;
}

async function updateLinks(platform, videos, prevCount) {
  const currCount = videos.length;
  const increment = currCount - prevCount;

  console.log(`Increment: ${increment}`);
  if (increment > 0) {
    console.log("Start updating links...");
    // Tranverse newly added videos'
    const newVideos = videos.slice(0, increment);
    newVideos.forEach(async (video) => {
      // Get contest number from title of video
      const titleString = getTitleString(video.title);
      // Update link for contest
      if (titleString) {
        await updateContestSolLink(platform, titleString, video.link);
      } else {
        console.log(`Unable to extract number from ${video.title}`);
      }
    });

    // Update prevVideoCount
    await updatePrevVideosCount(platform, currCount);
    console.log(`Done updating ${platform} links`);
  } else {
    console.log(`Skipping update for ${platform} ,Increment: ${increment}`);
  }
}
const fetchVideosAndUpdate = async () => {
  console.log("Starting Cron Job: Fetch Videos and Update Links.");
  const platforms = ["codeforces", "codechef", "leetcode"];

  // Get all playlists and last video count
  const [playlists, prevVideoCounts] = await Promise.all([
    fetchPlaylists(),
    fetchPrevVideosCount(),
  ]);

  console.log(prevVideoCounts);
  // Traverse playlists and update links for playlists where new videos are aded
  console.log("Updating contests with links...");
  playlists.forEach(async (videos, index) => {
    console.log(`Updating links for ${platforms[index]}`);
    console.log(`Videos length: ${videos.length}`);
    const prevCount = prevVideoCounts[index];
    await updateLinks(platforms[index], videos, prevCount);
  });
};

const fetchContestsAndUpdate = async () => {
  console.log("Starting Cron Job: Fetch Contests.");

  // Get last date contests were fetched
  const date = await ContestMeta.findOne();
  console.log(date.last_fetched_at);

  // Get array of all contests which are newly added
  console.log("Getting contests...");
  const contests = await getContests(date.last_fetched_at.toISOString());

  // console.log(contests);
  console.log(contests.length);
  // Store contests in the required format
  const newContests = [];
  contests.forEach((contest) => {
    newContests.push({
      title: contest.event,
      platform: contest.host.slice(0, -4),
      start_date: contest.start,
      contest_link: contest.href,
    });
  });

  if (newContests.length > 0) {
    console.log("Updating DB...");
    try {
      await Contest.insertMany(newContests, { ordered: false });
    } catch (e) {
      console.log(e);
    }
    console.log("done updating...");
  }

  console.log("Save current date...");
  date.last_fetched_at = new Date().toISOString().slice(0, 19);
  await date.save();
  console.log("Cron Job Done.");
};

function startCronJobs() {
  // Schedule contest fetching (Every 6 hours)
  cron.schedule("*/30 * * * *", async () => {
    console.log("Running contest fetch job...");
    await fetchContestsAndUpdate();
  });

  // Schedule YouTube video fetching (Every 30 minutes)
  cron.schedule("*/30 * * * *", async () => {
    console.log("Running YouTube fetch job...");
    await fetchVideosAndUpdate();
  });

  console.log("Cron jobs scheduled!");
  // fetchVideosAndUpdate();
  // fetchContestsAndUpdate();
}

export default startCronJobs;
