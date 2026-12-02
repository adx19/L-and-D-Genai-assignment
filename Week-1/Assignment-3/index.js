import "dotenv/config";
import express from "express";
import careerRouter from "./routes/career.js";

const app = express();

app.use(express.json());

app.use("/career", careerRouter);

const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});