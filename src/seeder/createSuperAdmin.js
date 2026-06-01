import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/User.js";

const createAdmin =
  async () => {
    await connectDB();

    const existing =
      await User.findOne({
        email:
          "admin@raymenu.com",
      });

    if (existing) {
      console.log(
        "Admin already exists"
      );

      process.exit();
    }

    await User.create({
      name: "Super Admin",
      email:
        "admin@raymenu.com",
      password:
        "Admin@123",
      role: "superadmin",
    });

    console.log(
      "Super Admin Created"
    );

    process.exit();
  };

createAdmin();