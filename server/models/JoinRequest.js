import mongoose from "mongoose";

const joinRequestSchema = new mongoose.Schema(
  {
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
    },

    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
        role: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    motivation: {
      type: String,
      required: true,
      trim: true,
      minlength: 30,
      maxlength: 500,
    },

    experience: {
      type: String,
      required: true,
      trim: true,
      maxlength: 400,
    },

    weeklyHours: {
      type: Number,
      required: true,
      min: 1,
      max: 40,
      validate: {
        validator: Number.isInteger,
        message: "Weekly hours must be a whole number",
      },
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);
joinRequestSchema.index({ team: 1, applicant: 1 }, { unique: true });
const JoinRequest = mongoose.model("JoinRequest", joinRequestSchema);

export default JoinRequest;