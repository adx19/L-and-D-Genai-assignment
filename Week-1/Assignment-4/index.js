import "dotenv/config";
import express from "express";
import helpdeskRouter from "./routes/helpdesk.js";

const app = express();

app.use(express.json());

app.use("/helpdesk", helpdeskRouter);

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});