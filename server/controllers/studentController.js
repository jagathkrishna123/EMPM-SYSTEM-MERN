import bcrypt from "bcrypt";
import Student from "../models/Student.js";


// CREATE STUDENT
export const createStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      rollNumber,
      department,
      academicYear,
    } = req.body;

    // CHECK EMAIL
    const existingEmail = await Student.findOne({
      email,
    });

    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // CHECK ROLL NUMBER
    const existingRoll = await Student.findOne({
      rollNumber,
    });

    if (existingRoll) {
      return res.status(400).json({
        success: false,
        message: "Roll number already exists",
      });
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // CREATE STUDENT
    const student = await Student.create({
      profileImage: req.file.filename,
      name,
      email,
      password: hashedPassword,
      rollNumber,
      department,
      academicYear,
    });

    res.status(201).json({
      success: true,
      student,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET STUDENTS
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      students,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE STUDENT
export const deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Student Deleted",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SINGLE STUDENT
export const getSingleStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    res.status(200).json({
      success: true,
      student,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE STUDENT
export const updateStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      rollNumber,
      department,
      academicYear,
    } = req.body;

    const updateData = {
      name,
      email,
      rollNumber,
      department,
      academicYear,
    };

    // NEW IMAGE
    if (req.file) {
      updateData.profileImage = req.file.filename;
    }

    // NEW PASSWORD
    if (password) {
      const hashedPassword = await bcrypt.hash(
        password,
        10
      );

      updateData.password = hashedPassword;
    }

    const updatedStudent =
      await Student.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );

    res.status(200).json({
      success: true,
      updatedStudent,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};