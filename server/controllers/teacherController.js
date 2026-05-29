import bcrypt from "bcrypt";
import Teacher from "../models/Teacher.js";


// CREATE TEACHER
export const createTeacher = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      department,
      academicYear,
      subject,
    } = req.body;

    const existingTeacher = await Teacher.findOne({ email });

    if (existingTeacher) {
      return res.status(400).json({
        success: false,
        message: "Teacher already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const teacher = await Teacher.create({
      profileImage: req.file.filename,
      name,
      email,
      password: hashedPassword,
      department,
      academicYear,
      subject,
    });

    res.status(201).json({
      success: true,
      teacher,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET TEACHERS
export const getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      teachers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE TEACHER
export const deleteTeacher = async (req, res) => {
  try {
    await Teacher.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Teacher Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SINGLE TEACHER
export const getSingleTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    res.status(200).json({
      success: true,
      teacher,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE TEACHER
export const updateTeacher = async (req, res) => {
  try {
    const {
      name,
      email,
      department,
      academicYear,
      subject,
    } = req.body;

    const updateData = {
      name,
      email,
      department,
      academicYear,
      subject,
    };

    // IF NEW IMAGE
    if (req.file) {
      updateData.profileImage = req.file.filename;
    }

    // IF PASSWORD EXISTS
    if (req.body.password) {
      const hashedPassword = await bcrypt.hash(
        req.body.password,
        10
      );

      updateData.password = hashedPassword;
    }

    const updatedTeacher =
      await Teacher.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );

    res.status(200).json({
      success: true,
      updatedTeacher,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};