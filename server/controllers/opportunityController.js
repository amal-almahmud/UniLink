import Opportunity from "../models/Opportunity.js";
import { createNotification } from "./notificationController.js";
async function notifyPublisher(userId, message) {
  try {
    await createNotification(
      userId,
      message,
      "opportunity"
    );
  } catch (error) {
    console.error("Notification error:", error.message);
  }
}
const allowedFields = [
  "title",
  "description",
  "category",
  "opportunityType",
  "officialSource",
  "registrationLink",
  "registrationInstructions",
  "eventDate",
  "eventLocation",
  "registrationDeadline",
  "academicLevel",
  "studentYears",
  "eligibleMajors",
  "majorsScope",
  "requiredSkills",
  "otherRequirements",
  "status",
];
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function isValidUrl(value) {
  try {
    const url = new URL(value);

    return (
      url.protocol === "http:" ||
      url.protocol === "https:"
    );
  } catch {
    return false;
  }
}

function validateOpportunity(data) {
  const errors = {};
  const stringFields = [
    "title",
    "description",
    "category",
    "opportunityType",
    "officialSource",
    "registrationLink",
    "registrationInstructions",
    "eventLocation",
    "academicLevel",
    "majorsScope",
    "otherRequirements",
    "status",
  ];

  for (const field of stringFields) {
    if (
      data[field] !== undefined &&
      typeof data[field] !== "string"
    ) {
      errors[field] = "Must be a string.";
    }
  }

  const arrayFields = [
    "studentYears",
    "eligibleMajors",
    "requiredSkills",
  ];

  for (const field of arrayFields) {
    if (
      data[field] !== undefined &&
      (
        !Array.isArray(data[field]) ||
        !data[field].every(
          (item) => typeof item === "string"
        )
      )
    ) {
      errors[field] = "Must be an array of strings.";
    }
  }

  const dateFields = [
    "eventDate",
    "registrationDeadline",
  ];

  for (const field of dateFields) {
    const value = data[field];

    if (
      value !== undefined &&
      value !== null &&
      value !== ""
    ) {
      if (
        (typeof value !== "string" &&
          !(value instanceof Date)) ||
        Number.isNaN(new Date(value).getTime())
      ) {
        errors[field] = "Must be a valid date.";
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return errors;
  }

  if (data.status === "published") {
    const requiredFields = [
      "title",
      "description",
      "category",
      "opportunityType",
      "officialSource",
      "eventDate",
      "eventLocation",
      "registrationDeadline",
      "academicLevel",
    ];

    requiredFields.forEach((field) => {
      if (!data[field] || !String(data[field]).trim()) {
        errors[field] = "This field is required.";
      }
    });

    if (
      (data.academicLevel === "Undergraduate" ||
        data.academicLevel === "Both") &&
      !data.studentYears?.length
    ) {
      errors.studentYears =
        "Select at least one student year.";
    }

    if (
      data.majorsScope === "specific" &&
      !data.eligibleMajors?.length
    ) {
      errors.eligibleMajors =
        "Select at least one major.";
    }
  }

  if (
    data.officialSource &&
    !isValidUrl(data.officialSource)
  ) {
    errors.officialSource =
      "Please enter a valid official source URL.";
  }

  if (
    data.registrationLink &&
    !isValidUrl(data.registrationLink)
  ) {
    errors.registrationLink =
      "Please enter a valid registration URL.";
  }

  if (
    data.eventDate &&
    data.registrationDeadline &&
    new Date(data.registrationDeadline) >
      new Date(data.eventDate)
  ) {
    errors.registrationDeadline =
      "Registration deadline cannot be after the event date.";
  }

  return errors;
}
export async function createOpportunity(request, response) {
  try {
    
    const data = {};

    for (const field of allowedFields) {
      if (request.body?.[field] !== undefined) {
        data[field] = request.body[field];
      }
    }

    data.status = data.status ?? "draft";

    if (!["draft", "published"].includes(data.status)) {
      return response.status(400).json({
        success: false,
        message: "Invalid opportunity status",
      });
    }

    const errors = validateOpportunity(data);

    if (Object.keys(errors).length > 0) {
      return response.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    const opportunity = await Opportunity.create({
      ...data,
      createdBy: request.user._id,
    });
    if (opportunity.status === "published") {
      await notifyPublisher(
        request.user._id,
        `Your opportunity "${opportunity.title}" has been published successfully.`
      );
    }

    return response.status(201).json({
      success: true,
      message: "Opportunity created successfully",
      opportunity,
    });
  } catch (error) {
    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return response.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return response.status(500).json({
      success: false,
      message: "Unable to create opportunity",
    });
  }
}
export async function getOpportunities(request, response) {
  try {
    const { title, keywords, opportunityType } = request.query;

    const filter = {
      status: "published",
    };

    if (title) {
      filter.title = {
        $regex: escapeRegex(String(title).trim()),
        $options: "i",
      };
    }

    if (opportunityType) {
      filter.opportunityType = String(opportunityType);
    }

    const searchKeywords = String(keywords || "")
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean);

    if (searchKeywords.length > 0) {
      filter.$and = searchKeywords.map((keyword) => ({
        $or: [
          {
            title: {
              $regex: escapeRegex(keyword),
              $options: "i",
            },
          },
          {
            description: {
              $regex: escapeRegex(keyword),
              $options: "i",
            },
          },
          {
            category: {
              $regex: escapeRegex(keyword),
              $options: "i",
            },
          },
          {
            opportunityType: {
              $regex: escapeRegex(keyword),
              $options: "i",
            },
          },
        ],
      }));
    }

    const opportunities = await Opportunity.find(filter)
      .sort({ createdAt: -1 });

    return response.status(200).json({
      success: true,
      count: opportunities.length,
      opportunities,
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      message: "Unable to retrieve opportunities",
    });
  }
}
export async function getMyOpportunities(request, response) {
  try {
    const { status } = request.query;

    const filter = {
      createdBy: request.user._id,
    };

    if (status && status !== "all") {
      if (!["draft", "published", "withdrawn"].includes(status)) {
        return response.status(400).json({
          success: false,
          message: "Invalid opportunity status",
        });
      }

      filter.status = status;
    }

    const opportunities = await Opportunity.find(filter)
      .sort({ createdAt: -1 });

    return response.status(200).json({
      success: true,
      count: opportunities.length,
      opportunities,
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      message: "Unable to retrieve your opportunities",
    });
  }
}
export async function getOpportunityById(request, response) {
  try {
    const opportunity = await Opportunity.findById(
      request.params.id
    );

    if (!opportunity) {
      return response.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    const isOwner =
      opportunity.createdBy.toString() ===
      request.user._id.toString();

    if (opportunity.status !== "published" && !isOwner) {
      return response.status(403).json({
        success: false,
        message: "You are not authorized to view this opportunity",
      });
    }

    return response.status(200).json({
      success: true,
      opportunity,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return response.status(400).json({
        success: false,
        message: "Invalid opportunity ID",
      });
    }

    return response.status(500).json({
      success: false,
      message: "Unable to retrieve opportunity",
    });
  }
}
export async function updateOpportunity(request, response) {
  try {
    const opportunity = await Opportunity.findById(
      request.params.id
    );

    if (!opportunity) {
      return response.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    if (
      opportunity.createdBy.toString() !==
      request.user._id.toString()
    ) {
      return response.status(403).json({
        success: false,
        message: "You are not authorized to edit this opportunity",
      });
    }

    if (opportunity.status === "withdrawn") {
      return response.status(400).json({
        success: false,
        message: "Withdrawn opportunities cannot be edited",
      });
    }

    const updatedData = {};

    for (const field of allowedFields) {
      if (request.body?.[field] !== undefined) {
        updatedData[field] = request.body[field];
      }
    }

    const mergedData = {
      ...opportunity.toObject(),
      ...updatedData,
    };

    if (!["draft", "published"].includes(mergedData.status)) {
      return response.status(400).json({
        success: false,
        message: "Invalid opportunity status",
      });
    }

    const errors = validateOpportunity(mergedData);

    if (Object.keys(errors).length > 0) {
      return response.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    const previousStatus = opportunity.status;

    Object.assign(opportunity, updatedData);

    await opportunity.save();

    if (
      previousStatus === "draft" &&
      opportunity.status === "published"
    ) {
      await notifyPublisher(
        request.user._id,
        `Your opportunity "${opportunity.title}" has been published successfully.`
      );
    }

    await opportunity.save();

    return response.status(200).json({
      success: true,
      message: "Opportunity updated successfully",
      opportunity,
    });
  } catch (error) {
    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return response.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return response.status(500).json({
      success: false,
      message: "Unable to update opportunity",
    });
  }
}
export async function deleteOpportunity(request, response) {
  try {
    const opportunity = await Opportunity.findById(
      request.params.id
    );

    if (!opportunity) {
      return response.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    if (
      opportunity.createdBy.toString() !==
      request.user._id.toString()
    ) {
      return response.status(403).json({
        success: false,
        message: "You are not authorized to delete this opportunity",
      });
    }

    await opportunity.deleteOne();

    return response.status(200).json({
      success: true,
      message: "Opportunity deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return response.status(400).json({
        success: false,
        message: "Invalid opportunity ID",
      });
    }

    return response.status(500).json({
      success: false,
      message: "Unable to delete opportunity",
    });
  }
}
export async function withdrawOpportunity(request, response) {
  try {
    const opportunity = await Opportunity.findById(
      request.params.id
    );

    if (!opportunity) {
      return response.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    if (
      opportunity.createdBy.toString() !==
      request.user._id.toString()
    ) {
      return response.status(403).json({
        success: false,
        message: "You are not authorized to withdraw this opportunity",
      });
    }

    if (opportunity.status !== "published") {
      return response.status(400).json({
        success: false,
        message: "Only published opportunities can be withdrawn",
      });
    }

    opportunity.status = "withdrawn";

    await opportunity.save();
    await notifyPublisher(
      request.user._id,
      `Your opportunity "${opportunity.title}" has been withdrawn.`
    );

    return response.status(200).json({
      success: true,
      message: "Opportunity withdrawn successfully",
      opportunity,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return response.status(400).json({
        success: false,
        message: "Invalid opportunity ID",
      });
    }

    return response.status(500).json({
      success: false,
      message: "Unable to withdraw opportunity",
    });
  }
}