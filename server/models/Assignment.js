import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    academicYear: {
      type: Number,
      required: true,
    },

    subject: {
      type: String,
      required: true,
    },

    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
    },

    teacherName: {
      type: String,
    },

    dueDate: {
      type: String,
    },
  },
  { timestamps: true }
);

const Assignment = mongoose.model(
  "Assignment",
  assignmentSchema
);

export default Assignment;