import "dotenv/config";
import express from "express";
import supportRouter from "./routes/support.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "AI Customer Support API is running.",
  });
});

app.use("/support", supportRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
