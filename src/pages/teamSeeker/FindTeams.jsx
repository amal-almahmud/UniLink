import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Plus, Search, UserRound, Users } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { apiRequest } from "../../api/client";
import teamSeekerSidebarItems from "./teamSeekerSidebarItems";
import "./FindTeams.css";

export default function FindTeams() {
  const navigate = useNavigate();
  const [teams, setTeams] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTeams() {
      try {
        const token =
          sessionStorage.getItem("unilinkToken") ||
          localStorage.getItem("unilinkToken");

        if (!token) {
          throw new Error("Log in to view teams.");
        }

        const result = await apiRequest("/api/teams", { token });
        if (active) setTeams(result.teams);
      } catch (error) {
        if (active) setError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTeams();

    return () => {
      active = false;
    };
  }, []);

  const query = searchTerm.trim().toLowerCase();
  const filteredTeams = teams.filter((team) =>
    [team.teamName, team.projectTitle, team.leader?.fullName].some((value) =>
      value?.toLowerCase().includes(query),
    ),
  );

  return (
    <DashboardLayout
      activeArea="Find a Team"
      sidebarItems={teamSeekerSidebarItems}
    >
      <section className="find-teams-page">
        <header className="find-teams-heading">
          <div>
            <h1>Find a Team</h1>
            <p>Browse student teams and see what they’re working on.</p>
          </div>

          <button
            type="button"
            className="post-request-button"
            onClick={() => navigate("/publish-team-request")}
          >
            <Plus size={19} />
            Post Team Request
          </button>
        </header>

        <div className="team-filters">
          <label className="team-search-field">
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search teams"
              value={searchTerm}
              placeholder="Search by team, project, or leader"
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>
        </div>

        {loading && <p role="status">Loading teams…</p>}
        {error && <p role="alert">{error}</p>}

        {!loading && !error && (
          <>
            <p className="team-results-summary">
              {filteredTeams.length} team(s) found
            </p>

            <div className="team-card-grid">
              {filteredTeams.map((team) => {
                const memberCount = team.members.filter(
                  (member) => member.status === "active",
                ).length;

                return (
                  <article className="team-card" key={team._id}>
                    <div className="team-card-header">
                      <div className="team-icon">
                        <Users size={23} aria-hidden="true" />
                      </div>
                    </div>

                    <h2>{team.teamName}</h2>
                    <p className="team-opportunity">{team.projectTitle}</p>
                    <p className="team-description">
                      {team.course} · Section {team.section}
                    </p>

                    <div className="team-information">
                      <span>
                        <UserRound size={17} aria-hidden="true" />
                        Led by {team.leader?.fullName || "Unknown"}
                      </span>

                      <span>
                        <Users size={17} aria-hidden="true" />
                        {memberCount} of {team.maxMembers} members
                      </span>
                    </div>

                    <button
                      type="button"
                      className="view-team-button"
                      onClick={() => navigate(`/team-details?id=${team._id}`)}
                    >
                      View Team
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>

            {filteredTeams.length === 0 && (
              <div className="team-empty-state">
                <h2>No teams found</h2>
                {searchTerm && (
                  <button type="button" onClick={() => setSearchTerm("")}>
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </DashboardLayout>
  );
}