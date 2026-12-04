import { useEffect, useState } from "react";
import { CalendarDays, Eye, Users } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import teamSeekerSidebarItems from "./teamSeekerSidebarItems";
import { apiRequest } from "../../api/client";
import "./MyApplications.css";

const tabs = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "accepted", label: "Accepted" },
  { value: "rejected", label: "Rejected" },
];

const statusLabels = {
  pending: "Pending",
  accepted: "Accepted",
  rejected: "Rejected",
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadApplications() {
      try {
        const token =
          sessionStorage.getItem("unilinkToken") ||
          localStorage.getItem("unilinkToken");

        if (!token) {
          throw new Error("Log in to view your applications.");
        }

        const { data } = await apiRequest("/api/join-requests/me", { token });
        if (active) setApplications(data);
      } catch (error) {
        if (active) setError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadApplications();

    return () => {
      active = false;
    };
  }, []);

  const filteredApplications =
    activeTab === "all"
      ? applications
      : applications.filter((application) => application.status === activeTab);

  function closeDetails() {
    setSelectedApplication(null);
  }

  return (
    <DashboardLayout
      activeArea="Find a Team"
      sidebarItems={teamSeekerSidebarItems}
    >
      <section className="my-applications-page">
        <header className="my-applications-heading">
          <h1>My Applications</h1>
          <p>Track your team applications and review your submitted information.</p>
        </header>

        <div className="application-tabs" role="group" aria-label="Filter by status">
          {tabs.map(({ value, label }) => (
            <button
              type="button"
              key={value}
              className={activeTab === value ? "active" : ""}
              aria-pressed={activeTab === value}
              onClick={() => setActiveTab(value)}
            >
              {label}
            </button>
          ))}
        </div>

        {loading && <p role="status">Loading applications…</p>}
        {error && <p role="alert">{error}</p>}

        {!loading && !error && (
          <>
            <div className="applications-list">
              {filteredApplications.map((application) => (
                <article className="application-list-card" key={application._id}>
                  <div className="application-list-main">
                    <div className="application-team-icon">
                      <Users size={22} aria-hidden="true" />
                    </div>

                    <div>
                      <div className="application-title-row">
                        <h2>{application.team?.teamName || "Team unavailable"}</h2>
                        <span
                          className={`application-status status-${application.status}`}
                        >
                          {statusLabels[application.status] || application.status}
                        </span>
                      </div>

                      {application.team?.projectTitle && (
                        <p className="application-opportunity">
                          {application.team.projectTitle}
                        </p>
                      )}

                      <div className="application-list-meta">
                        <span>
                          Role: <strong>{application.role || "Not specified"}</strong>
                        </span>
                        <span>
                          <CalendarDays size={16} aria-hidden="true" />
                          Applied on {dateFormatter.format(new Date(application.createdAt))}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="application-list-actions">
                    <button
                      type="button"
                      className="application-view-button"
                      onClick={() => setSelectedApplication(application)}
                    >
                      <Eye size={17} aria-hidden="true" />
                      View
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredApplications.length === 0 && (
              <div className="applications-empty-state">
                <Users size={34} aria-hidden="true" />
                <h2>No applications found</h2>
                <p>
                  {activeTab === "all"
                    ? "You haven’t applied to any teams yet."
                    : "You don’t have any applications with this status."}
                </p>
              </div>
            )}
          </>
        )}
      </section>

      {selectedApplication && (
        <div className="applications-modal-backdrop" onClick={closeDetails}>
          <div
            className="applications-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-details-title"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") closeDetails();
            }}
          >
            <button
              type="button"
              className="applications-modal-close"
              aria-label="Close application details"
              onClick={closeDetails}
            >
              ×
            </button>

            <h2 id="application-details-title">Application Details</h2>

            <div className="application-detail-row">
              <strong>Team</strong>
              <span>{selectedApplication.team?.teamName || "Team unavailable"}</span>
            </div>

            <div className="application-detail-row">
              <strong>Project</strong>
              <span>{selectedApplication.team?.projectTitle || "Not available"}</span>
            </div>

            <div className="application-detail-row">
              <strong>Role</strong>
              <span>{selectedApplication.role || "Not specified"}</span>
            </div>

            <div className="application-detail-row">
              <strong>Status</strong>
              <span>
                {statusLabels[selectedApplication.status] || selectedApplication.status}
              </span>
            </div>

            <div className="application-detail-row">
              <strong>Hours per week</strong>
              <span>{selectedApplication.weeklyHours ?? "Not specified"}</span>
            </div>

            <div className="application-detail-message">
              <strong>Motivation</strong>
              <p>{selectedApplication.motivation || "No motivation recorded."}</p>
            </div>

            <div className="application-detail-message">
              <strong>Relevant Skills or Experience</strong>
              <p>{selectedApplication.experience || "No experience recorded."}</p>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}