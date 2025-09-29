import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const articlesDir = path.join(__dirname, "../articles");

export const getAllArticles = (req, res) => {
    const files = fs.readdirSync(articlesDir);
    const articles = files.map(file => {
        const data = JSON.parse(fs.readFileSync(path.join(articlesDir, file), "utf-8"));
        return { id: data.id, title: data.title, date: data.date };
    });
    res.json(articles);
};

export const getArticleById = (req, res) => {
    const filePath = path.join(articlesDir, `${req.params.id}.json`);
    if (!fs.existsSync(filePath)) {
        return res.status(404).send("Article not found");
    }
    const article = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.json(article);
};
