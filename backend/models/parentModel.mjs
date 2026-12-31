
import mongoose from "mongoose";

const parentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    parentUID: {
      type: String,
      required: true,
      unique: true,
    },

    removed: {
        type: Boolean,
        default: false
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Not Selected"],
      default: "Not Selected",
    },

    dob: {
      type: Date,
      required: true,
    },

    hashedPassword: {
      type: String,
      required: true,
      // select: false,
    },

    profileimage: {
      type: String,
      default: "",
    },

    idimage: {
      type: String,
      required: true,
    },

    district: {
      type: String,
      required: true,
      trim: true,
    },

    traditionalAuthority: {
      type: String,
      required: true,
      trim: true,
    },

    village: {
      type: String,
      required: true,
      trim: true,
    },

    relationshipType: {
      type: String,
      enum: ["Parent", "Guardian", "Other"],
      required: true,
    },

    children: {
      type: [String],
      required: true,
      validate: {
        validator: (children) => children.length > 0,
        message: "At least one child must be provided.",
      },
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

const parentModel =
  mongoose.models.parents ||
  mongoose.model("parents", parentSchema);

export default parentModel;
