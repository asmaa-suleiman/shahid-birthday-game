
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Shahid from "../models/Shahid.js";
import Submission from "../models/Submission.js";

export const loginShahid = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (
      typeof username !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
      });
    }

    const shahid = await Shahid.findOne({ username });

    if (!shahid || !(await bcrypt.compare(password, shahid.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }

    const token = jwt.sign(
      { id: shahid._id.toString(), role: "shahid" },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ success: true, token });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

export const getApprovedSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({
      status: "approved",
    })
      .select("playerName avatar adventure answers birthdayWish createdAt")
      .sort({ createdAt: -1 });

    res.json({ success: true, submissions });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not load birthday messages",
    });
  }
};
