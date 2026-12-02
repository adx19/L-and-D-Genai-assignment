import "dotenv/config";
import express from "express";
import shoppingRouter from "./routes/shopping.js";

const app = express();

app.use(express.json());

app.use("/shopping", shoppingRouter);

const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});