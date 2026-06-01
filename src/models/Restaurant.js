import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    slug: {
      type: String,
      unique: true,
      required: true
    },

    logo: String,

    banner: String,

    theme: {
      type: String,
      default: "luxury"
    },

    plan: {
      type: String,
      enum: ["free", "pro", "business"],
      default: "free"
    },

    active: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Restaurant",
  restaurantSchema
);