import express from "express";

import {
  
  getTeachers,
  deleteTeacher,
  createTeacher,
  updateTeacher,
  getSingleTeacher,
} from "../controllers/teacherController.js";
import upload from "../middleware/upload.js";


const router = express.Router();

router.post("/", upload.single("profileImage"), createTeacher);

router.get("/", getTeachers);

router.delete("/:id", deleteTeacher);

router.get("/:id", getSingleTeacher);

// UPDATE
router.put("/:id", upload.single("profileImage"), updateTeacher);

export default router;