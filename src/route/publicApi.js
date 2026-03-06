import express from "express";
import userController from "../controller/userController.js";

export const publicApi = express.Router();

publicApi.post("/register", userController.register);
publicApi.post("/login", userController.login);
