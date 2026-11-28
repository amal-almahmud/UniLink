export function getProfile(request, response) {
  return response.status(200).json({
    success: true,
    user: request.user,
  });
}

export async function updateProfile(
  request,
  response,
) {
  try {
    const { fullName, major, academicLevel } =
      request.body;

    if (fullName) {
      request.user.fullName = fullName.trim();
    }

    if (major) {
      request.user.major = major.trim();
    }

    if (academicLevel) {
      request.user.academicLevel = academicLevel;
    }

    const updatedUser = await request.user.save();

    return response.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: updatedUser._id,
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        major: updatedUser.major,
        academicLevel: updatedUser.academicLevel,
      },
    });
  } catch (error) {
    console.error(
      `Update profile error: ${error.message}`,
    );

    if (error.name === "ValidationError") {
      return response.status(400).json({
        success: false,
        message: "Invalid profile data",
      });
    }

    return response.status(500).json({
      success: false,
      message: "Unable to update profile",
    });
  }
}