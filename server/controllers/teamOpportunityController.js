import mongoose from "mongoose";

import Team from "../models/Team.js";
import TeamOpportunity from "../models/TeamOpportunity.js";

function isOwner(opportunity, userId) {
  return String(opportunity.createdBy) === String(userId);
}

function validateOpportunity(data) {
  const errors = {};

  if (!data.title?.trim()) {
    errors.title = "Title is required.";
  }

  if (!data.description?.trim()) {
    errors.description = "Description is required.";
  }

  if (!data.goals?.trim()) {
    errors.goals = "Goals are required.";
  }

  if (!data.opportunityType?.trim()) {
    errors.opportunityType =
      "Opportunity type is required.";
  }

  if (!data.deadline) {
    errors.deadline = "Deadline is required.";
  }

  if (!Array.isArray(data.roles) || data.roles.length === 0) {
    errors.roles = "At least one role is required.";
  } else {
    data.roles.forEach((role, index) => {
      if (!role.title?.trim()) {
        errors[`roles.${index}.title`] =
          "Role title is required.";
      }

      if (!role.skills?.trim()) {
        errors[`roles.${index}.skills`] =
          "Role skills are required.";
      }

      if (
        !Number.isInteger(Number(role.numberOfMembers)) ||
        Number(role.numberOfMembers) < 1
      ) {
        errors[`roles.${index}.numberOfMembers`] =
          "Number of members must be at least 1.";
      }
    });
  }

  return errors;
}

function getData(body = {}) {
  return {
    title: body.title,
    description: body.description,
    goals: body.goals,
    opportunityType: body.opportunityType,
    deadline: body.deadline,
    roles: body.roles,
    status: body.status || "draft",
  };
}

function formatRoles(roles) {
  return roles.map((role) => ({
    title: role.title.trim(),
    skills: role.skills.trim(),
    numberOfMembers: Number(
      role.numberOfMembers,
    ),
  }));
}

export async function createTeamOpportunity(
  request,
  response,
) {
  try {
    const data = getData(request.body);
    const errors = validateOpportunity(data);

    if (Object.keys(errors).length > 0) {
      return response.status(400).json({
        success: false,
        message: "Validation failed.",
        errors,
      });
    }

    const roles = formatRoles(data.roles);

    const maxMembers =
      roles.reduce(
        (total, role) =>
          total + role.numberOfMembers,
        0,
      ) + 1;

    const team = await Team.create({
      teamName: data.title.trim(),
      projectTitle: data.title.trim(),
      course: request.body.course || "SWE 363",
      section: request.body.section || "F11",
      maxMembers,
      progress: 0,
      leader: request.user._id,
      members: [
        {
          user: request.user._id,
          role: "Team Leader",
          status: "active",
        },
      ],
    });

    const opportunity = await TeamOpportunity.create({
      ...data,
      roles,
      createdBy: request.user._id,
      team: team._id,
    });

    return response.status(201).json({
      success: true,
      message: "Team opportunity created successfully.",
      opportunity,
      team,
    });
  } catch (error) {
    console.error(
      "Create team opportunity error:",
      error,
    );

    return response.status(500).json({
      success: false,
      message:
        "Unable to create team opportunity.",
    });
  }
}

export async function getMyTeamOpportunities(
  request,
  response,
) {
  try {
    const opportunities = await TeamOpportunity.find({
      createdBy: request.user._id,
    })
      .populate("team")
      .sort({ createdAt: -1 });

    return response.status(200).json({
      success: true,
      opportunities,
    });
  } catch (error) {
    console.error(
      "Get my team opportunities error:",
      error,
    );

    return response.status(500).json({
      success: false,
      message:
        "Unable to retrieve team opportunities.",
    });
  }
}

export async function getPublishedTeamOpportunities(
  request,
  response,
) {
  try {
    const opportunities = await TeamOpportunity.find({
      status: "published",
    })
      .populate("team")
      .sort({ createdAt: -1 });

    return response.status(200).json({
      success: true,
      opportunities,
    });
  } catch (error) {
    console.error(
      "Get published team opportunities error:",
      error,
    );

    return response.status(500).json({
      success: false,
      message:
        "Unable to retrieve published team opportunities.",
    });
  }
}

export async function updateTeamOpportunity(
  request,
  response,
) {
  try {
    const { id } = request.params;

    if (!mongoose.isValidObjectId(id)) {
      return response.status(400).json({
        success: false,
        message: "Invalid team opportunity ID.",
      });
    }

    const opportunity = await TeamOpportunity.findById(id);

    if (!opportunity) {
      return response.status(404).json({
        success: false,
        message: "Team opportunity not found.",
      });
    }

    if (!isOwner(opportunity, request.user._id)) {
      return response.status(403).json({
        success: false,
        message:
          "You are not authorized to edit this opportunity.",
      });
    }

    const data = getData(request.body);
    const errors = validateOpportunity(data);

    if (Object.keys(errors).length > 0) {
      return response.status(400).json({
        success: false,
        message: "Validation failed.",
        errors,
      });
    }

    opportunity.title = data.title.trim();
    opportunity.description =
      data.description.trim();
    opportunity.goals = data.goals.trim();
    opportunity.opportunityType =
      data.opportunityType.trim();
    opportunity.deadline = data.deadline;
    opportunity.roles = formatRoles(data.roles);

    if (
      ["draft", "published", "withdrawn"].includes(
        data.status,
      )
    ) {
      opportunity.status = data.status;
    }

    await opportunity.save();

    return response.status(200).json({
      success: true,
      message:
        "Team opportunity updated successfully.",
      opportunity,
    });
  } catch (error) {
    console.error(
      "Update team opportunity error:",
      error,
    );

    return response.status(500).json({
      success: false,
      message:
        "Unable to update team opportunity.",
    });
  }
}

export async function withdrawTeamOpportunity(
  request,
  response,
) {
  try {
    const opportunity = await TeamOpportunity.findById(
      request.params.id,
    );

    if (!opportunity) {
      return response.status(404).json({
        success: false,
        message: "Team opportunity not found.",
      });
    }

    if (!isOwner(opportunity, request.user._id)) {
      return response.status(403).json({
        success: false,
        message:
          "You are not authorized to withdraw this opportunity.",
      });
    }

    opportunity.status = "withdrawn";
    await opportunity.save();

    return response.status(200).json({
      success: true,
      message:
        "Team opportunity withdrawn successfully.",
      opportunity,
    });
  } catch (error) {
    console.error(
      "Withdraw team opportunity error:",
      error,
    );

    return response.status(500).json({
      success: false,
      message:
        "Unable to withdraw team opportunity.",
    });
  }
}

export async function deleteTeamOpportunity(
  request,
  response,
) {
  try {
    const opportunity = await TeamOpportunity.findById(
      request.params.id,
    );

    if (!opportunity) {
      return response.status(404).json({
        success: false,
        message: "Team opportunity not found.",
      });
    }

    if (!isOwner(opportunity, request.user._id)) {
      return response.status(403).json({
        success: false,
        message:
          "You are not authorized to delete this opportunity.",
      });
    }

    await opportunity.deleteOne();

    return response.status(200).json({
      success: true,
      message:
        "Team opportunity deleted successfully.",
    });
  } catch (error) {
    console.error(
      "Delete team opportunity error:",
      error,
    );

    return response.status(500).json({
      success: false,
      message:
        "Unable to delete team opportunity.",
    });
  }
}