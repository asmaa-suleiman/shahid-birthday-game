
import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    playerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    avatar: {
      type: String,
      required: true,
      enum: ["girl1", "girl2", "boy1", "boy2"],
    },

    adventure: {
      type: String,
      required: true,
      enum: ["biryani", "dance", "game", "restaurant"],
    },

  answers: {
  type: Map,
  of: String,
  required: true,
  validate: {
    validator: (answers) =>
      answers && answers.size === 9,
    message: "Exactly 9 answers are required",
  },
},

    birthdayWish: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },

    status: {
      type: String,
      enum: ["pending", "approved"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;
