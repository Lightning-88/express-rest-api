import express from "express";
import userController from "../controller/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

export const privateApi = express.Router();

privateApi.use(authMiddleware);

privateApi.get("/profile", userController.getUser);
privateApi.patch("/profile/update", userController.updateUser);
privateApi.delete("/logout", userController.logoutUser);
