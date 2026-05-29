import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    departmentName: {
      type: String,
      required: true,
    },

    academicYear: {
      type: Number,
      required: true,
      enum: [1, 2, 3, 4],
    },

    subjects: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

const Department = mongoose.model("Department", departmentSchema);

export default Department;