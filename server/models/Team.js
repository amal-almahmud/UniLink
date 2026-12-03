import mongoose from "mongoose";

const teamMemberSchema = new mongoose.Schema(
  {
    user: {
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

    joinDate: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    _id: false,
  },
);

const teamSchema = new mongoose.Schema(
  {
    teamName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    projectTitle: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 150,
    },

    course: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    section: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },

    maxMembers: {
      type: Number,
      required: true,
      min: 1,
      max: 20,
    },

    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },

    leader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    members: {
      type: [teamMemberSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const Team = mongoose.model("Team", teamSchema);

export default Team;