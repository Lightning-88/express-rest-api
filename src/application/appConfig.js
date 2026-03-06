import express from "express";
import { errorMiddleware } from "../middleware/errorMiddleware.js";
import { publicApi } from "../route/publicApi.js";
import { privateApi } from "../route/privateApi.js";
import morgan from "morgan";

export const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use("/api/auth", publicApi);
app.use("/api/user", privateApi);
app.use(errorMiddleware);
