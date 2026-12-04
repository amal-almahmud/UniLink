import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import DashboardLayout from "../../layouts/DashboardLayout";
import teamLeaderSidebarItems from "./teamLeaderSidebarItems";
import { apiRequest } from "../../api/client";
import "./MyTeam.css";

function getToken() {
  return (
    localStorage.getItem("unilinkToken") ||
    sessionStorage.getItem("unilinkToken")
  );
}

function getCurrentUserId() {
  try {
    const token = getToken();

    if (!token) {
      return null;
    }

    const payload = JSON.parse(
      atob(token.split(".")[1]),
    );

    return payload.id || payload._id || payload.userId;
  } catch {
    return null;
  }
}

export default function MyTeam() {
  const navigate = useNavigate();

  const [team, setTeam] = useState(null);
  const [message, setMessage] = useState("");
  const [selectedMember, setSelectedMember] =
    useState(null);
  const [role, setRole] = useState("");

  const loadTeam = async () => {
    try {
      const result = await apiRequest("/api/teams", {
        token: getToken(),
      });

      const currentUserId = getCurrentUserId();

      const currentTeam = (result.teams || []).find(
        (item) =>
          String(item.leader?._id || item.leader) ===
          String(currentUserId),
      );

      setTeam(currentTeam || result.teams?.[0] || null);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTeam();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const updateMemberRole = async () => {
    if (!selectedMember || !role.trim()) {
      return;
    }

    try {
      const result = await apiRequest(
        `/api/teams/${team._id}/members/${selectedMember.user._id}/role`,
        {
          method: "PATCH",
          token: getToken(),
          body: {
            role: role.trim(),
          },
        },
      );

      setTeam(result.team);
      setSelectedMember(null);
      setRole("");
      setMessage("Member role updated successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const removeMember = async (member) => {
    const confirmed = window.confirm(
      "Remove this member from the team?",
    );

    if (!confirmed) {
      return;
    }

    try {
      const result = await apiRequest(
        `/api/teams/${team._id}/members/${member.user._id}`,
        {
          method: "DELETE",
          token: getToken(),
        },
      );

      setTeam(result.team);
      setMessage("Member removed successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (!team) {
    return (
      <DashboardLayout
        activeArea="Manage a Team"
        sidebarItems={teamLeaderSidebarItems}
      >
        <section className="my-team-page">
          <p>{message || "No team found."}</p>
        </section>
      </DashboardLayout>
    );
  }

  const leaderId = String(
    team.leader?._id || team.leader,
  );

  return (
    <DashboardLayout
      activeArea="Manage a Team"
      sidebarItems={teamLeaderSidebarItems}
    >
      <section className="my-team-page">
        <header className="my-team-heading">
          <h1>My Team</h1>
          <p>
            Manage your team members, roles, and team
            progress.
          </p>
        </header>

        {message && (
          <p className="form-message">{message}</p>
        )}

        <section className="team-overview-card">
          <div className="team-overview-item">
            <span>Team name</span>
            <strong>{team.teamName}</strong>
          </div>

          <div className="team-overview-item">
            <span>Project title</span>
            <strong>{team.projectTitle}</strong>
          </div>

          <div className="team-overview-item">
            <span>Course</span>
            <strong>
              {team.course} · Section {team.section}
            </strong>
          </div>

          <div className="team-overview-item">
            <span>Members</span>
            <strong>
              {team.members.length} of {team.maxMembers}
            </strong>
          </div>

          <div className="team-overview-item">
            <span>Team progress</span>
            <strong>{team.progress}%</strong>
          </div>
        </section>

        <div className="team-table-wrapper">
          <table className="team-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Major</th>
                <th>Assigned Role</th>
                <th>Join Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {team.members.map((member) => {
                const memberId = String(
                  member.user?._id || member.user,
                );

                const isLeader = memberId === leaderId;

                return (
                  <tr key={memberId}>
                    <td>
                      {member.user?.fullName ||
                        member.user?.email ||
                        "Unknown"}
                    </td>

                    <td>{member.user?.major || "—"}</td>

                    <td>{member.role}</td>

                    <td>
                      {member.joinDate
                        ? new Date(
                            member.joinDate,
                          ).toLocaleDateString()
                        : "—"}
                    </td>

                    <td>{member.status}</td>

                    <td>
                      <div className="team-actions">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/applicant-profile?id=${memberId}`,
                            )
                          }
                        >
                          View Profile
                        </button>

                        {!isLeader && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedMember(member);
                                setRole(member.role);
                              }}
                            >
                              Change Role
                            </button>

                            <button
                              type="button"
                              className="remove-member-button"
                              onClick={() =>
                                removeMember(member)
                              }
                            >
                              Remove Member
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {selectedMember && (
          <div className="role-modal-overlay">
            <div className="role-modal">
              <h2>Change member role</h2>

              <label htmlFor="assigned-role">
                Assigned Role
              </label>

              <input
                id="assigned-role"
                value={role}
                onChange={(event) =>
                  setRole(event.target.value)
                }
              />

              <div className="role-modal-actions">
                <button
                  type="button"
                  className="role-confirm-button"
                  onClick={updateMemberRole}
                >
                  Confirm
                </button>

                <button
                  type="button"
                  className="role-cancel-button"
                  onClick={() => {
                    setSelectedMember(null);
                    setRole("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}