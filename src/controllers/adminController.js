import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const articlesDir = path.join(__dirname, "../articles");

export const login = (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "1234") {
        req.session.isAdmin = true;
        res.send("Login successful");
    } else {
        res.status(401).send("ERROR");
    }
};

export const getDashboard = (req, res) => {
    const files = fs.readdirSync(articlesDir);
    const articles = files.map(file => JSON.parse(fs.readFileSync(path.join(articlesDir, file), "utf-8")));
    res.json(articles);
};

export const addArticle = (req, res) => {
    const { title, content, date } = req.body;
    const id = Date.now(); 
    const newArticle = { id, title, content, date };

    fs.writeFileSync(path.join(articlesDir, `${id}.json`), JSON.stringify(newArticle, null, 2));
    res.send("Article added successfully");
};

export const editArticle = (req, res) => {
    const filePath = path.join(articlesDir, `${req.params.id}.json`);
    if (!fs.existsSync(filePath)) {
        return res.status(404).send("Article not found");
    }

    const { title, content, date } = req.body;
    const updatedArticle = { id: req.params.id, title, content, date };

    fs.writeFileSync(filePath, JSON.stringify(updatedArticle, null, 2));
    res.send("Article updated successfully");
};

export const deleteArticle = (req, res) => {
    const filePath = path.join(articlesDir, `${req.params.id}.json`);
    if (!fs.existsSync(filePath)) {
        return res.status(404).send("Article not found");
    }
    fs.unlinkSync(filePath);
    res.send("Article deleted successfully");
};
