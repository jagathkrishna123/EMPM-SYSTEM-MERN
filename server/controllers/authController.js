import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import Teacher from "../models/Teacher.js";
import Student from "../models/Student.js";


// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body; // add validation in future

    // CHECK TEACHER
    const teacher = await Teacher.findOne({
      email,
    });

    if (teacher) {

      const isMatch = await bcrypt.compare(
        password,
        teacher.password
      );

      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: "Invalid Credentials",
        });
      }

      const token = jwt.sign(
        {
          id: teacher._id,
          role: "teacher",
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      return res.status(200).json({
        success: true,
        role: "teacher",
        token,
        user: teacher,
      });
    }

    // CHECK STUDENT
    const student = await Student.findOne({
      email,
    });

    if (!student) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      {
        id: student._id,
        role: "student",
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      role: "student",
      token,
      user: student,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};