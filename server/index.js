import dotenv from "dotenv";
dotenv.config({ path: "./.env" }); 
import express from "express";
import cors from "cors";
import quoteRoute from "./routes/quote.js";

console.log("GROQ KEY:", process.env.GROQ_API_KEY);

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/quote", quoteRoute);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
