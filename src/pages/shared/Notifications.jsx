import { useState, useEffect } from "react";
import { apiRequest } from "../../api/client";
import {
  Compass,
  Bookmark,
  Search,
  FileText,
  Plus,
  UserSearch,
  Send,
  UsersRound,
  ChevronRight,
} from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "./Notifications.css";

const sidebarItemsByArea = {
  "Find a Team": [
    {
      label: "Browse Opportunities",
      to: "/opportunities",
      icon: Compass,
    },
    {
      label: "Saved Opportunities",
      to: "/saved-opportunities",
      icon: Bookmark,
    },
    {
      label: "Find a Team",
      to: "/find-team",
      icon: UsersRound,
    },
    {
      label: "Looking for a Team",
      to: "/looking-for-team",
      icon: Search,
    },
    {
      label: "My Applications and Invitations",
      to: "/applications",
      icon: FileText,
    },
  ],

  "Manage a Team": [
    {
      label: "Create Team Opportunity",
      to: "/create-team-opportunity",
      icon: Plus,
    },
    {
      label: "My Opportunities",
      to: "/my-opportunities",
      icon: FileText,
    },
    {
      label: "Applications Management",
      to: "/applications-management",
      icon: UsersRound,
    },
    {
      label: "My Team",
      to: "/my-team",
      icon: UserSearch,
    },
    {
      label: "Team Updates",
      to: "/team-updates",
      icon: Send,
    },
  ],

  "Publish an Opportunity": [
    {
      label: "Browse Opportunities",
      to: "/opportunities",
      icon: Compass,
    },
    {
      label: "Check Existing Opportunities",
      to: "/existing-opportunities",
      icon: Search,
    },
    {
      label: "Post University Opportunity",
      to: "/publish-opportunity",
      icon: Plus,
    },
    {
      label: "My Posted Opportunities",
      to: "/posted-opportunities",
      icon: FileText,
    },
  ],
};

const filters = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Applications",
    value: "application",
  },
  {
    label: "Team Updates",
    value: "team",
  },
  {
    label: "Opportunities",
    value: "opportunity",
  },
];

function formatNotification(notification) {
  const titles = {
    "join-request": "Application Update",
    team: "Team Update",
    opportunity: "Opportunity Update",
    general: "Notification",
  };

  return {
    id: notification._id,
    category:
      notification.type === "join-request"
        ? "application"
        : notification.type,
    title: titles[notification.type] || "Notification",
    message: notification.message,
    time: new Date(notification.createdAt).toLocaleString(),
    unread: !notification.isRead,
  };
}

function getNotificationIcon(category) {
  if (category === "application") {
    return FileText;
  }

  if (category === "team") {
    return UsersRound;
  }

  return Compass;
}

function Notifications({ userName = "Student Name" }) {
  const [activeArea, setActiveArea] = useState("Find a Team");
  const [activeFilter, setActiveFilter] = useState("all");
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [updating, setUpdating] = useState(false);
  useEffect(() => {
    async function loadNotifications() {
      try {
        const token =
          sessionStorage.getItem("unilinkToken") ||
          localStorage.getItem("unilinkToken");

        const result = await apiRequest("/api/notifications", {
          token,
        });

        setNotifications(
          result.notifications.map(formatNotification)
        );
      } catch (error) {
        setApiError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadNotifications();
  }, []);
  const sidebarItems = sidebarItemsByArea[activeArea];

  const visibleNotifications =
    activeFilter === "all"
      ? notifications
      : notifications.filter(
          (notification) =>
            notification.category === activeFilter
        );

  async function markAsRead(id) {
    if (updating) return;

    setUpdating(true);
    setApiError("");

    try {
      const token =
        sessionStorage.getItem("unilinkToken") ||
        localStorage.getItem("unilinkToken");

      await apiRequest(`/api/notifications/${id}/read`, {
        method: "PUT",
        token,
      });

      setNotifications((currentNotifications) =>
        currentNotifications.map((notification) =>
          notification.id === id
            ? { ...notification, unread: false }
            : notification
        )
      );
    } catch (error) {
      setApiError(error.message);
    } finally {
      setUpdating(false);
    }
  }
  async function markAllAsRead() {
    if (updating) return;

    setUpdating(true);
    setApiError("");

    try {
      const token =
        sessionStorage.getItem("unilinkToken") ||
        localStorage.getItem("unilinkToken");

      await apiRequest("/api/notifications/read-all", {
        method: "PUT",
        token,
      });

      setNotifications((currentNotifications) =>
        currentNotifications.map((notification) => ({
          ...notification,
          unread: false,
        }))
      );
    } catch (error) {
      setApiError(error.message);
    } finally {
      setUpdating(false);
    }
  }
  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      activeArea={activeArea}
      onAreaChange={setActiveArea}
      studentName={userName}
    >
      <section className="notifications-page">
        <header className="notifications-heading">
          <h1>Notifications</h1>
          <button
          type="button"
          className="notifications-tab"
          onClick={markAllAsRead}
          disabled={
            loading ||
            updating ||
            !notifications.some((notification) => notification.unread)
          }
        >
          Mark All as Read
        </button>
          <p>
            Stay informed about applications, teams, and
            opportunities.
          </p>
        </header>

        <div
          className="notifications-tabs"
          role="tablist"
          aria-label="Notification categories"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`notifications-tab ${
                activeFilter === filter.value
                  ? "notifications-tab--active"
                  : ""
              }`}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        {loading && <p>Loading notifications...</p>}
        {apiError && (
          <p style={{ color: "red" }}>{apiError}</p>
        )}
        <section className="notifications-list">
          {visibleNotifications.map((notification) => {
            const Icon = getNotificationIcon(
              notification.category
            );

            return (
              <button
                className={`notification-row ${
                  notification.unread
                    ? "notification-row--unread"
                    : ""
                }`}
                type="button"
                key={notification.id}
                onClick={() => markAsRead(notification.id)}
                disabled={updating}
              >
                <span className="notification-row-icon">
                  <Icon size={22} />
                </span>

                <span className="notification-row-content">
                  <strong>{notification.title}</strong>

                  <span className="notification-row-message">
                    {notification.message}
                  </span>

                  <span className="notification-row-time">
                    {notification.time}
                  </span>
                </span>

                <ChevronRight
                  className="notification-row-arrow"
                  size={22}
                />
              </button>
            );
          })}

          {!loading && !apiError && visibleNotifications.length === 0 && (
            <div className="notifications-empty">
              <h2>No notifications</h2>
              <p>
                There are no notifications in this category.
              </p>
            </div>
          )}
        </section>
      </section>
    </DashboardLayout>
  );
}

export default Notifications;