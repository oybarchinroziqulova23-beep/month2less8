import express from "express";
import bodyParser from "body-parser";
import session from "express-session";

import guestRoutes from "./src/routes/guest.js";
import adminRoutes from "./src/routes/admin.js";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
    secret: "super-secret-key",
    resave: false,
    saveUninitialized: true
}));

app.use("/", guestRoutes);
app.use("/admin", adminRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
