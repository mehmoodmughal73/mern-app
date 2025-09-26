import express from "express";
import cors from "cors";
import records from "./routes/record.js";

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Root route for browser
app.get("/", (req, res) => {
  res.send("🚀 MERN Backend is running!");
});

// ✅ Simple test route (for debugging)
app.get("/ping", (req, res) => {
  res.send("pong");
});

// ✅ Main route for records
app.use("/record", records);

// ✅ Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on port ${PORT}`);
});

