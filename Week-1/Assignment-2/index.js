import "dotenv/config";
import express from "express";
import interviewRouter from "./routes/interview.js";

const app = express();

app.use(express.json());

app.use("/interview", interviewRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});