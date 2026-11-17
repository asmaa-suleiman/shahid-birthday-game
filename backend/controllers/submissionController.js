
import Submission from "../models/Submission.js";

// POST /api/submissions
export const createSubmission = async (req, res) => {
  try {
    const {
      playerName,
      avatar,
      adventure,
      answers,
      birthdayWish,
    } = req.body;

    // Validate required fields
    if (
      !playerName ||
      !avatar ||
      !adventure ||
      !answers ||
      !birthdayWish
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Validate answers
    if (
      typeof answers !== "object" ||
      Array.isArray(answers) ||
      Object.keys(answers).length !== 9 ||
      Object.values(answers).some(
        (answer) => typeof answer !== "string" || !answer.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please answer all 9 questions",
      });
    }

    // Save submission to MongoDB
    const submission = await Submission.create({
      playerName,
      avatar,
      adventure,
      answers,
      birthdayWish,
    });

    res.status(201).json({
      success: true,
      message: "Birthday submission saved successfully! 🎂",
      submissionId: submission._id,
    });

  } catch (error) {
    console.error("Submission error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error while saving submission",
    });
  }
};

 // GET /api/submissions
export const getSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      submissions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch submissions",
    });
  }
};

// PATCH /api/submissions/:id/approve
export const approveSubmission = async (req, res) => {
  try {
    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true, runValidators: true }
    );

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found",
      });
    }

    res.json({
      success: true,
      message: "Submission approved!",
      submission,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to approve submission",
    });
  }
};

// DELETE /api/submissions/:id
export const deleteSubmission = async (req, res) => {
  try {
    const submission = await Submission.findByIdAndDelete(
      req.params.id
    );

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found",
      });
    }

    res.json({
      success: true,
      message: "Submission deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete submission",
    });
  }
};
