import express from "express";

import {
    createAssignment,
  deleteAssignment,
  getAssignments,
  getStudentAssignments,
} from "../controllers/assignmentController.js";

const router = express.Router();

router.post("/", createAssignment);

router.get("/", getAssignments);

router.get("/student", getStudentAssignments);

router.delete("/:id", deleteAssignment);

export default router;