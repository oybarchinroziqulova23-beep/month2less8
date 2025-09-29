import { Router } from "express";
import { login, getDashboard, addArticle, editArticle, deleteArticle } from "../controllers/adminController.js";

const router = Router();

function isAuthen(req, res, next) {
    if (req.session && req.session.isAdmin) {
        return next();
    }
    res.status(401).send("Unauthorized. Please log in as admin.");
}

router.post("/login", login);
router.get("/dashboard", isAuthen, getDashboard);
router.post("/add", isAuthen, addArticle);
router.post("/edit/:id", isAuthen, editArticle);
router.post("/delete/:id", isAuthen, deleteArticle);
export default router;
