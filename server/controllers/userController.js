function formatUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    major: user.major,
    academicLevel: user.academicLevel,
    skills: user.skills || "",
    interests: user.interests || "",
    experience: user.experience || "",
  };
}

export function getProfile(request, response) {
  return response.status(200).json({
    success: true,
    user: formatUser(request.user),
  });
}

export async function updateProfile(request, response) {
  try {
    const {
      fullName,
      major,
      academicLevel,
      skills,
      interests,
      experience,
    } = request.body;

    const fields = {
      fullName,
      major,
      academicLevel,
      skills,
      interests,
      experience,
    };

    for (const [field, value] of Object.entries(fields)) {
      if (value !== undefined) {
        if (typeof value !== "string") {
          return response.status(400).json({
            success: false,
            message: `Invalid ${field}`,
          });
        }

        request.user[field] = value.trim();
      }
    }

    const updatedUser = await request.user.save();

    return response.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: formatUser(updatedUser),
    });
  } catch (error) {
    console.error(`Update profile error: ${error.message}`);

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