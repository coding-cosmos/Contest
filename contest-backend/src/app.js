import express from "express";
import cors from 'cors';
import { configDotenv } from "dotenv";
import { errorHandler } from "./middlewares/errorHandler.js";
import bookMarkRouter from "./routes/Bookmark.router.js";
import contestRouter from "./routes/Contest.router.js";

configDotenv();
const app = express();

app.use(cors({origin:process.env.CLIENT_ORIGIN_URL}));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/contests",contestRouter);
app.use("/api/bookmark",bookMarkRouter);

app.use(errorHandler);

export default app;
