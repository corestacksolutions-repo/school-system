
import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    classUID: {
      type: String,
      required: true,
      unique: true,
    },

    removed: {
        type: Boolean,
        default: false
    },

    schoolLevel: {
      type: String,
      enum: ["Primary", "Secondary"],
      required: true,
    },

    className: {
      type: String,
      required: true,
      trim: true,
    },

    subjects: {
      type: [String],
      required: true,
      validate: {
        validator: (subjects) => subjects.length > 0,
        message: "A class must have at least one subject.",
      },
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

// Prevent duplicate classes within the same school level
classSchema.index(
  { schoolLevel: 1, className: 1 },
  { unique: true }
);

const classModel =
  mongoose.models.class ||
  mongoose.model("class", classSchema);

export default classModel;
