import JoinRequest from "../models/JoinRequest.js";
import Team from "../models/Team.js";

export async function createJoinRequest(request, response) {
  const { teamId, role, motivation, experience, weeklyHours, agreement } =
    request.body ?? {};

  if (typeof teamId !== "string" || !/^[a-f\d]{24}$/i.test(teamId)) {
    return response.status(400).json({
      success: false,
      message: "A valid team ID is required",
    });
  }

  if (
    typeof role !== "string" ||
    typeof motivation !== "string" ||
    typeof experience !== "string" ||
    !Number.isInteger(weeklyHours) ||
    agreement !== true
  ) {
    return response.status(400).json({
      success: false,
      message: "Complete all application fields and confirm the agreement",
    });
  }

  try {
    const teamExists = await Team.exists({ _id: teamId });

    if (!teamExists) {
      return response.status(404).json({
        success: false,
        message: "Team not found",
      });
    }

    const joinRequest = await JoinRequest.create({
      team: teamId,
      applicant: request.user._id,
      role,
      motivation,
      experience,
      weeklyHours,
    });

    return response.status(201).json({
      success: true,
      data: joinRequest,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return response.status(400).json({
        success: false,
        message: "Check the role, motivation, experience, and weekly hours",
      });
    }

    if (error.code === 11000) {
      return response.status(409).json({
        success: false,
        message: "You already applied to this team",
      });
    }

    return response.status(500).json({
      success: false,
      message: "Unable to submit your application",
    });
  }
}

export async function getMyJoinRequests(request, response) {
  try {
    const joinRequests = await JoinRequest.find({
      applicant: request.user._id,
    })
      .populate("team", "teamName projectTitle course section")
      .sort({ createdAt: -1 });

    return response.status(200).json({
      success: true,
      data: joinRequests,
    });
  } catch {
    return response.status(500).json({
      success: false,
      message: "Unable to load your applications",
    });
  }
}