import dotenv from "dotenv";
dotenv.config({ path: "./.env" }); // 👈 FORCE IT

import express from "express";
import cors from "cors";
import quoteRoute from "./routes/quote.js";

console.log("GROQ KEY:", process.env.GROQ_API_KEY);

const app = express();AC
app.use(cors());
app.use(express.json());

app.use("/api/quote", quoteRoute);

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
