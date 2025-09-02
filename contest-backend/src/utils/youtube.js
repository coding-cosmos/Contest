import  youtube  from "@googleapis/youtube";
import { configDotenv } from "dotenv";

configDotenv();


async function getYTClient(apiKey) {
  const auth = new youtube.auth.GoogleAuth({
    apiKey,
  });

  const authClient = await auth.getClient();
  const client = youtube.youtube({
    version: "v3",
    auth: authClient,
  });

  return client;
}

async function playlistItemsList(client, part, playlistId, pageToken) {
  const response = await client.playlistItems.list({
    part,
    playlistId,
    pageToken,
    maxResults: 50,
  });

  return response.data;
}

async function getVideos(platform) {
  const client = await getYTClient(process.env.YT_APIKEY);
  const playlistIds = {
    codeforces: "PLcXpkI9A-RZLUfBSNp-YQBCOezZKbDSgB",
    leetcode: "PLcXpkI9A-RZI6FhydNz3JBt_-p_i25Cbr",
    codechef: "PLcXpkI9A-RZIZ6lsE0KCcLWeKNoG45fYr",
  };

  const playlistId = playlistIds[platform];

  let nextPageToken = "";
  let isNextPageToken = true;
  const videos = [];
  while (isNextPageToken) {
    const data = await playlistItemsList(
      client,
      ["snippet"],
      playlistId,
      nextPageToken
    );

    data.items.forEach((item) => {
      //   console.log(item.snippet);
      videos.push({
        date: item.snippet.publishedAt,
        title: item.snippet.title,
        link: `https://www.youtube.com/watch?v=${item.snippet.resourceId.videoId}`,
      });
    });

    nextPageToken = data.nextPageToken;

    isNextPageToken = nextPageToken !== undefined;
  }

  return videos;
}

// async function main() {
//   //
//   //   Codeforces
//   // const videos = await getVideos( "codeforces");
//   //   LeetCode
//   // const videos = await getVideos( "leetcode");
//   //   Codechef
//   //   const videos = await getVideos( "codechef");
//   //   console.log(videos);
//   //   console.log(videos.length);
//   // videos.forEach((video) => {
//   //   const contestName = video.title.split("|")[0].trim();
//   //   console.log(contestName);
//   // });
// }

// main();
export { getVideos };
