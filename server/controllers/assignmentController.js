import Assignment from "../models/Assignment.js";


// CREATE ASSIGNMENT
export const createAssignment = async (
  req,
  res
) => {
  try {
    const assignment =
      await Assignment.create(req.body);

    res.status(201).json({
      success: true,
      assignment,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL ASSIGNMENTS
export const getAssignments = async (
  req,
  res
) => {
  try {
    const assignments = await Assignment.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      assignments,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET STUDENT ASSIGNMENTS
export const getStudentAssignments =
  async (req, res) => {
    try {
      const {
        department,
        academicYear,
        subject,
      } = req.query;

      const assignments =
        await Assignment.find({
          department,
          academicYear,
          subject,
        });

      res.status(200).json({
        success: true,
        assignments,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

  // DELETE ASSIGNMENT
export const deleteAssignment =
  async (req, res) => {
    try {

      await Assignment.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message: "Assignment Deleted",
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };