import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  UserRound,
  Users,
} from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { apiRequest } from "../../api/client";
import teamSeekerSidebarItems from "./teamSeekerSidebarItems";
import "./TeamDetails.css";

export default function TeamDetails() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const teamId = searchParams.get("id");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!teamId) return;

    let active = true;

    async function loadTeam() {
      try {
        const token =
          sessionStorage.getItem("unilinkToken") ||
          localStorage.getItem("unilinkToken");

        if (!token) {
          throw new Error("Log in to view team details.");
        }

        const { team } = await apiRequest(
          `/api/teams/${encodeURIComponent(teamId)}`,
          { token },
        );

        if (active) setResult({ teamId, team });
      } catch (error) {
        if (active) setResult({ teamId, error: error.message });
      }
    }

    loadTeam();

    return () => {
      active = false;
    };
  }, [teamId]);

  const currentResult = result?.teamId === teamId ? result : null;
  const team = currentResult?.team;
  const error = teamId ? currentResult?.error : "Choose a team first.";
  const members = team?.members.filter((member) => member.status === "active") ?? [];
  const availablePositions = team
    ? Math.max(0, team.maxMembers - members.length)
    : 0;

  return (
    <DashboardLayout
      activeArea="Find a Team"
      sidebarItems={teamSeekerSidebarItems}
    >
      <section className="team-details-page">
        <button
          type="button"
          className="back-to-teams-button"
          onClick={() => navigate("/find-teams")}
        >
          <ArrowLeft size={18} />
          Back to Teams
        </button>

        {error && <p role="alert">{error}</p>}
        {!team && !error && <p role="status">Loading team details…</p>}

        {team && (
          <>
            <header className="team-details-header">
              <div>
                <div className="team-title-row">
                  <h1>{team.teamName}</h1>
                  <span>{availablePositions > 0 ? "Open" : "Full"}</span>
                </div>
                <p className="details-opportunity-name">{team.projectTitle}</p>
              </div>

              <button
                type="button"
                className="apply-team-button"
                disabled={availablePositions === 0}
                onClick={() => navigate(`/apply-to-team?team=${team._id}`)}
              >
                Apply to Join
              </button>
            </header>

            <div className="team-summary-grid">
              <article className="team-summary-card">
                <Users size={22} />
                <div>
                  <strong>{members.length} of {team.maxMembers}</strong>
                  <span>Current members</span>
                </div>
              </article>

              <article className="team-summary-card">
                <UserRound size={22} />
                <div>
                  <strong>{team.leader?.fullName || "Unknown"}</strong>
                  <span>Team leader</span>
                </div>
              </article>

              <article className="team-summary-card">
                <CheckCircle2 size={22} />
                <div>
                  <strong>{availablePositions}</strong>
                  <span>Available positions</span>
                </div>
              </article>
            </div>

            <div className="team-details-layout">
              <div className="team-details-main">
                <article className="details-content-card">
                  <h2>Current Members</h2>
                  <div className="current-member-list">
                    {members.map((member) => {
                      const name = member.user?.fullName || "Team member";
                      const initials = name
                        .split(/\s+/)
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("");

                      return (
                        <div
                          className="current-member"
                          key={member.user?._id ?? `${member.role}-${member.joinDate}`}
                        >
                          <span className="member-avatar">{initials}</span>
                          <div>
                            <strong>{name}</strong>
                            <span>{member.role}</span>
                          </div>
                        </div>
                      );
                    })}
                    {members.length === 0 && <p>No active members yet.</p>}
                  </div>
                </article>
              </div>

              <aside className="team-details-sidebar">
                <article className="details-content-card">
                  <h2>Team Information</h2>
                  <div className="team-detail-item">
                    <CalendarDays size={19} />
                    <div>
                      <strong>Course and Section</strong>
                      <span>{team.course} · Section {team.section}</span>
                    </div>
                  </div>
                </article>
              </aside>
            </div>
          </>
        )}
      </section>
    </DashboardLayout>
  );
}