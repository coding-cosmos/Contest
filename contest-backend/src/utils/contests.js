import axios from "axios";
import { configDotenv } from "dotenv";
// import fs from "node:fs";

configDotenv();

// const config = {
//   params: {
//     host__regex: "^(leetcode\\.com|codeforces\\.com|codechef\\.com)$",
//     limit: 10,
//     order_by: "-start",
//   },
//   headers: {
//     Authorization: `ApiKey ${process.env.CONTEST_APIKEY}`,
//   },
// };

const getContests = async (last_fetched_at) => {
  const res = await axios.get("https://clist.by:443/api/v4/contest/",{
    params: {
      host__regex: "^(leetcode\\.com|codeforces\\.com|codechef\\.com)$",
      // host__regex: "^(codechef\\.com)$",
      limit: 100,
      order_by: "-start",
      start__gte: `${last_fetched_at}`
    },
    headers: {
      Authorization: `ApiKey ${process.env.CONTEST_APIKEY}`,
    },
  });
  return res.data.objects;
};

// function saveToText(data) {
//   fs.writeFile("test.txt", JSON.stringify(data), function (err) {
//     if (err) {
//       console.log(err);
//     }
//   });
// }

// async function main() {
//   const contests = await getContests();
//   saveToText(contests)
// }

// main();

export { getContests };
