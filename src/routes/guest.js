import { Router } from "express";
import { getAllArticles, getArticleById } from "../controllers/guestController.js";

const router = Router();
router.get("/", getAllArticles);
router.get("/article/:id", getArticleById);
export default router;
