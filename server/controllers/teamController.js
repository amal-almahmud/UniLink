import mongoose from "mongoose";
import Team from "../models/Team.js";

function populateTeam(query) {
  return query
    .populate("leader", "fullName email major academicLevel")
    .populate(
      "members.user",
      "fullName email major academicLevel",
    );
}

function isTeamLeader(team, userId) {
  return String(team.leader._id || team.leader) === String(userId);
}

export async function createTeam(request, response) {
  try {
    const {
      teamName,
      projectTitle,
      course,
      section,
      maxMembers,
      progress = 0,
    } = request.body;

    if (
      !teamName?.trim() ||
      !projectTitle?.trim() ||
      !course?.trim() ||
      !section?.trim() ||
      maxMembers === undefined
    ) {
      return response.status(400).json({
        success: false,
        message:
          "teamName, projectTitle, course, section, and maxMembers are required",
      });
    }

    const parsedMaxMembers = Number(maxMembers);
    const parsedProgress = Number(progress);

    if (
      !Number.isInteger(parsedMaxMembers) ||
      parsedMaxMembers < 1 ||
      parsedMaxMembers > 20
    ) {
      return response.status(400).json({
        success: false,
        message: "maxMembers must be an integer between 1 and 20",
      });
    }

    if (
      !Number.isFinite(parsedProgress) ||
      parsedProgress < 0 ||
      parsedProgress > 100
    ) {
      return response.status(400).json({
        success: false,
        message: "progress must be between 0 and 100",
      });
    }

    const team = await Team.create({
      teamName: teamName.trim(),
      projectTitle: projectTitle.trim(),
      course: course.trim(),
      section: section.trim(),
      maxMembers: parsedMaxMembers,
      progress: parsedProgress,
      leader: request.user._id,
      members: [
        {
          user: request.user._id,
          role: "Team Leader",
          status: "active",
        },
      ],
    });

    const populatedTeam = await populateTeam(
      Team.findById(team._id),
    );

    return response.status(201).json({
      success: true,
      message: "Team created successfully",
      team: populatedTeam,
    });
  } catch (error) {
    console.error(`Create team error: ${error.message}`);

    return response.status(500).json({
      success: false,
      message: "Unable to create team",
    });
  }
}

export async function getTeams(request, response) {
  try {
    const teams = await populateTeam(
      Team.find().sort({ createdAt: -1 }),
    );

    return response.status(200).json({
      success: true,
      teams,
    });
  } catch (error) {
    console.error(`Get teams error: ${error.message}`);

    return response.status(500).json({
      success: false,
      message: "Unable to get teams",
    });
  }
}

export async function getTeamById(request, response) {
  try {
    const { id } = request.params;

    if (!mongoose.isValidObjectId(id)) {
      return response.status(400).json({
        success: false,
        message: "Invalid team ID",
      });
    }

    const team = await populateTeam(Team.findById(id));

    if (!team) {
      return response.status(404).json({
        success: false,
        message: "Team was not found",
      });
    }

    return response.status(200).json({
      success: true,
      team,
    });
  } catch (error) {
    console.error(`Get team error: ${error.message}`);

    return response.status(500).json({
      success: false,
      message: "Unable to get team",
    });
  }
}

export async function updateTeam(request, response) {
  try {
    const { id } = request.params;

    if (!mongoose.isValidObjectId(id)) {
      return response.status(400).json({
        success: false,
        message: "Invalid team ID",
      });
    }

    const team = await Team.findById(id);

    if (!team) {
      return response.status(404).json({
        success: false,
        message: "Team was not found",
      });
    }

    if (!isTeamLeader(team, request.user._id)) {
      return response.status(403).json({
        success: false,
        message: "Only the team leader can update this team",
      });
    }

    const allowedFields = [
      "teamName",
      "projectTitle",
      "course",
      "section",
      "maxMembers",
      "progress",
    ];

    for (const field of allowedFields) {
      if (request.body[field] !== undefined) {
        team[field] = request.body[field];
      }
    }

    if (team.maxMembers < team.members.length) {
      return response.status(400).json({
        success: false,
        message:
          "maxMembers cannot be less than the current number of members",
      });
    }

    await team.save();

    const populatedTeam = await populateTeam(
      Team.findById(team._id),
    );

    return response.status(200).json({
      success: true,
      message: "Team updated successfully",
      team: populatedTeam,
    });
  } catch (error) {
    console.error(`Update team error: ${error.message}`);

    return response.status(500).json({
      success: false,
      message: "Unable to update team",
    });
  }
}

export async function deleteTeam(request, response) {
  try {
    const { id } = request.params;

    if (!mongoose.isValidObjectId(id)) {
      return response.status(400).json({
        success: false,
        message: "Invalid team ID",
      });
    }

    const team = await Team.findById(id);

    if (!team) {
      return response.status(404).json({
        success: false,
        message: "Team was not found",
      });
    }

    if (!isTeamLeader(team, request.user._id)) {
      return response.status(403).json({
        success: false,
        message: "Only the team leader can delete this team",
      });
    }

    await team.deleteOne();

    return response.status(200).json({
      success: true,
      message: "Team deleted successfully",
    });
  } catch (error) {
    console.error(`Delete team error: ${error.message}`);

    return response.status(500).json({
      success: false,
      message: "Unable to delete team",
    });
  }
}

export async function updateMemberRole(
  request,
  response,
) {
  try {
    const { id, userId } = request.params;
    const { role } = request.body;

    if (
      !mongoose.isValidObjectId(id) ||
      !mongoose.isValidObjectId(userId)
    ) {
      return response.status(400).json({
        success: false,
        message: "Invalid team ID or user ID",
      });
    }

    if (!role?.trim()) {
      return response.status(400).json({
        success: false,
        message: "Member role is required",
      });
    }

    const team = await Team.findById(id);

    if (!team) {
      return response.status(404).json({
        success: false,
        message: "Team was not found",
      });
    }

    if (!isTeamLeader(team, request.user._id)) {
      return response.status(403).json({
        success: false,
        message: "Only the team leader can update member roles",
      });
    }

    const member = team.members.find(
      (item) => String(item.user) === String(userId),
    );

    if (!member) {
      return response.status(404).json({
        success: false,
        message: "Member was not found in this team",
      });
    }

    member.role = role.trim();
    await team.save();

    const populatedTeam = await populateTeam(
      Team.findById(team._id),
    );

    return response.status(200).json({
      success: true,
      message: "Member role updated successfully",
      team: populatedTeam,
    });
  } catch (error) {
    console.error(
      `Update member role error: ${error.message}`,
    );

    return response.status(500).json({
      success: false,
      message: "Unable to update member role",
    });
  }
}

export async function removeMember(request, response) {
  try {
    const { id, userId } = request.params;

    if (
      !mongoose.isValidObjectId(id) ||
      !mongoose.isValidObjectId(userId)
    ) {
      return response.status(400).json({
        success: false,
        message: "Invalid team ID or user ID",
      });
    }

    const team = await Team.findById(id);

    if (!team) {
      return response.status(404).json({
        success: false,
        message: "Team was not found",
      });
    }

    if (!isTeamLeader(team, request.user._id)) {
      return response.status(403).json({
        success: false,
        message: "Only the team leader can remove members",
      });
    }

    if (String(team.leader) === String(userId)) {
      return response.status(400).json({
        success: false,
        message: "The team leader cannot be removed",
      });
    }

    const originalLength = team.members.length;

    team.members = team.members.filter(
      (member) => String(member.user) !== String(userId),
    );

    if (team.members.length === originalLength) {
      return response.status(404).json({
        success: false,
        message: "Member was not found in this team",
      });
    }

    await team.save();

    const populatedTeam = await populateTeam(
      Team.findById(team._id),
    );

    return response.status(200).json({
      success: true,
      message: "Member removed successfully",
      team: populatedTeam,
    });
  } catch (error) {
    console.error(`Remove member error: ${error.message}`);

    return response.status(500).json({
      success: false,
      message: "Unable to remove member",
    });
  }
}