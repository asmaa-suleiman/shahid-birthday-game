
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Shahid from "../models/Shahid.js";

async function createShahid() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const username = process.env.SHAHID_USERNAME;
    const password = process.env.SHAHID_PASSWORD;

    if (!username || !password) {
      throw new Error("Missing Shahid credentials in .env");
    }

    const existing = await Shahid.findOne({ username });

    if (existing) {
      console.log("Shahid account already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await Shahid.create({
      username,
      password: hashedPassword,
    });

    console.log("Shahid account created successfully!");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createShahid();
