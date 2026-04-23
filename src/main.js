import express from "express";
import { connectDB } from "./DB/connection.js";
import { authRouter, userRouter, noteRouter } from "./modules/index.js";
const app = express();
const port = 3000;

// database connection
connectDB();

// Middleware
app.use(express.json());

// Routing
app.use("/auth", authRouter);
app.use("/user", userRouter);
app.use("/note", noteRouter);

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});