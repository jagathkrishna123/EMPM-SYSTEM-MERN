import express from "express";

import {
  getStudents,
  deleteStudent,
  createStudent,
  getSingleStudent,
  updateStudent,
} from "../controllers/studentController.js";

import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/", upload.single("profileImage"), createStudent);

router.get("/", getStudents);

router.delete("/:id", deleteStudent);

// GET SINGLE
router.get("/:id", getSingleStudent);


// UPDATE
router.put("/:id", upload.single("profileImage"), updateStudent);

export default router;