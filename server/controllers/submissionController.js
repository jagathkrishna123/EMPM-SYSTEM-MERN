import Submission from "../models/Submission.js";


// CREATE SUBMISSION
export const createSubmission = async (
  req,
  res
) => {
  try {
    const submission =
      await Submission.create(req.body);

    res.status(201).json({
      success: true,
      submission,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SUBMISSIONS OF ASSIGNMENT
export const getSubmissions =
  async (req, res) => {
    try {
      const submissions =
        await Submission.find({
          assignmentId: req.params.id,
        });

      res.status(200).json({
        success: true,
        submissions,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };


// EVALUATE SUBMISSION
export const evaluateSubmission =
  async (req, res) => {
    try {
      const { marks, feedback } = req.body;

      const updatedSubmission =
        await Submission.findByIdAndUpdate(
          req.params.id,
          {
            marks,
            feedback,
            status: "Evaluated",
          },
          { new: true }
        );

      res.status(200).json({
        success: true,
        updatedSubmission,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };


  // GET STUDENT SUBMISSION
export const getStudentSubmission =
  async (req, res) => {
    try {

      const submission =
        await Submission.findOne({
          assignmentId:
            req.params.assignmentId,

          studentId:
            req.params.studentId,
        });

      res.status(200).json({
        success: true,
        submission,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };