import mongoose from "mongoose";

const teamRoleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    skills: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    numberOfMembers: {
      type: Number,
      required: true,
      min: 1,
      max: 20,
    },
  },
  {
    _id: true,
  },
);

const teamOpportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 150,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },

    goals: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },

    opportunityType: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    deadline: {
      type: Date,
      required: true,
    },

    roles: {
      type: [teamRoleSchema],
      required: true,
      validate: {
        validator: (roles) => roles.length > 0,
        message: "At least one role is required.",
      },
    },

    status: {
      type: String,
      enum: ["draft", "published", "withdrawn"],
      default: "draft",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const TeamOpportunity = mongoose.model(
  "TeamOpportunity",
  teamOpportunitySchema,
);

export default TeamOpportunity;