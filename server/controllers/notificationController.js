import Notification from "../models/Notification.js";

export async function getNotifications(
  request,
  response,
) {
  try {
    const notifications = await Notification.find({
      recipient: request.user._id,
    }).sort({ createdAt: -1 });

    return response.status(200).json({
      success: true,
      notifications: notifications,
    });
  } catch (error) {
    console.error(
      `Get notifications error: ${error.message}`,
    );

    return response.status(500).json({
      success: false,
      message: "Unable to get notifications",
    });
  }
}

export async function markAsRead(
  request,
  response,
) {
  try {
    const notification =
      await Notification.findOneAndUpdate(
        {
          _id: request.params.id,
          recipient: request.user._id,
        },
        {
          isRead: true,
        },
        {
          new: true,
        },
      );

    if (!notification) {
      return response.status(404).json({
        success: false,
        message: "Notification was not found",
      });
    }

    return response.status(200).json({
      success: true,
      message: "Notification marked as read",
      notification: notification,
    });
  } catch (error) {
    console.error(
      `Mark notification error: ${error.message}`,
    );

    return response.status(500).json({
      success: false,
      message: "Unable to update notification",
    });
  }
}

export async function markAllAsRead(
  request,
  response,
) {
  try {
    await Notification.updateMany(
      {
        recipient: request.user._id,
        isRead: false,
      },
      {
        isRead: true,
      },
    );

    return response.status(200).json({
      success: true,
      message: "All notifications marked as read",
    });
  } catch (error) {
    console.error(
      `Mark all notifications error: ${error.message}`,
    );

    return response.status(500).json({
      success: false,
      message: "Unable to update notifications",
    });
  }
}

export async function createNotification(
  recipient,
  message,
  type = "general",
) {
  return Notification.create({
    recipient: recipient,
    message: message,
    type: type,
  });
}