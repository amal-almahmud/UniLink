import mongoose from "mongoose";

const opportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      default: "",
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    category: {
      type: String,
      enum: [
        "",
        "Academic",
        "Technology",
        "Student Activities",
        "Career Development",
      ],
      default: "",
    },

    opportunityType: {
      type: String,
      enum: [
        "",
        "Hackathon",
        "Competition",
        "Workshop",
        "Club Activity",
      ],
      default: "",
    },

    officialSource: {
      type: String,
      trim: true,
      default: "",
    },

    registrationLink: {
      type: String,
      trim: true,
      default: "",
    },

    registrationInstructions: {
      type: String,
      trim: true,
      default: "",
    },

    eventDate: {
      type: Date,
      default: null,
    },

    eventLocation: {
      type: String,
      trim: true,
      default: "",
    },

    registrationDeadline: {
      type: Date,
      default: null,
    },

    academicLevel: {
      type: String,
      enum: [
        "",
        "Undergraduate",
        "Graduate",
        "Both",
      ],
      default: "",
    },

    studentYears: {
      type: [
        {
          type: String,
          enum: [
            "Orientation Year",
            "Freshman",
            "Sophomore",
            "Junior",
            "Senior",
          ],
        },
      ],
      default: [],
    },

    eligibleMajors: {
      type: [String],
      default: [],
    },

    majorsScope: {
      type: String,
      enum: ["all", "specific"],
      default: "all",
    },

    requiredSkills: {
      type: [
        {
          type: String,
          enum: [
            "Technical",
            "Communication",
            "Teamwork",
            "Leadership",
          ],
        },
      ],
      default: [],
    },

    otherRequirements: {
      type: String,
      trim: true,
      default: "",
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
  },
  {
    timestamps: true,
  },
);

const Opportunity = mongoose.model(
  "Opportunity",
  opportunitySchema,
);

export default Opportunity;