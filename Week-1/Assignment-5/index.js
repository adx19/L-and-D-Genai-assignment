import "dotenv/config";
import express from "express";
import expensesRouter from "./routes/expenses.js";

const app = express();

app.use(express.json());

app.use("/expenses", expensesRouter);

const PORT = process.env.PORT || 5004;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});