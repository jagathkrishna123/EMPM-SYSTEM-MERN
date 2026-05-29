import express from "express";

import {
  getSubmissions,
  evaluateSubmission,
  createSubmission,
  getStudentSubmission,
} from "../controllers/submissionController.js";

const router = express.Router();

router.post("/", createSubmission);

router.get("/:id", getSubmissions);

router.put("/:id", evaluateSubmission);

router.get("/student/:assignmentId/:studentId",  getStudentSubmission);

export default router;