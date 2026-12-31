
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    studentUID: {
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

    hashedPassword: {
      type: String,
      required: true,
      // select: false,
    },

    gender: {
      type: String,
      enum: ["Male", "Female"],
      required: true,
    },

    dob: {
      type: Date,
      required: true,
    },

    className: {
      type: String,
      required: true,
      trim: true,
    },

    admissionYear: {
      type: Number,
      required: true,
    },

    subjects: {
      type: [String],
      required: true,
      validate: {
        validator: (subjects) => subjects.length >= 6,
        message: "A student must have at least 6 subjects.",
      },
    },

    profileimage: {
      type: String,
      default: "",
    },

    parent: {
      name: {
        type: String,
        required: true,
        trim: true,
      },
      phone: {
        type: String,
        required: true,
        trim: true,
      },
      email: {
        type: String,
        lowercase: true,
        trim: true,
        default: "",
      },
    },

    residence: {
      address: {
        type: String,
        default: "",
        trim: true,
      },
      homeDistrict: {
        type: String,
        default: "",
        trim: true,
      },
      homeVillage: {
        type: String,
        default: "",
        trim: true,
      },
    },

    accommodation: {
      type: {
        type: String,
        enum: ["Day Scholar", "Boarding"],
        required: true,
      },
      hostel: {
        type: String,
        default: "",
        trim: true,
      },
      roomNumber: {
        type: String,
        default: "",
        trim: true,
      },
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

const studentModel =
  mongoose.models.students ||
  mongoose.model("students", studentSchema);

export default studentModel;
