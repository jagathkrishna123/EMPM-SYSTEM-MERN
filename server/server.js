import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import departmentRoutes from "./routes/departmentRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js"
import studentRoutes from "./routes/studentRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import assignmentRoutes from "./routes/assignmentRoutes.js"
import submissionRoutes from "./routes/submissionRoutes.js"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));


app.use("/api/departments", departmentRoutes);


app.use("/api/teachers", teacherRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/assignments", assignmentRoutes);

app.use("/api/submissions", submissionRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});