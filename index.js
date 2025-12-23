const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const app = express();
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

dotenv.config();
app.use(express.json());
app.use(cors());

app.use("/api/users", userRoutes);
app.get("/", (req, res) => {
  res.send("Node.JS app is running.");
});

connectDB().then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on PORT: ${process.env.PORT}`);
  });
});
