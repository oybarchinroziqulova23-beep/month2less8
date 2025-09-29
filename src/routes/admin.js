import { Router } from "express";
import { login, getDashboard, addArticle, editArticle, deleteArticle } from "../controllers/adminController.js";

const router = Router();

function isAuth( req,res, next){
    if(req.session && req.session.isAdmin){
        return next();
    }
    res.status(404).send("Not authorized yet,please log in ")
}

router.post("/login", login);
router.get("/dashboard", isAuth, getDashboard);
router.post("/add", isAuth, addArticle);
router.post("/edit/:id", isAuth, editArticle);
router.post("/delete/:id", isAuth, deleteArticle);
export default router;
