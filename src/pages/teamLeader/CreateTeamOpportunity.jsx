import { useState } from "react";
import { useNavigate } from "react-router";

import DashboardLayout from "../../layouts/DashboardLayout";
import teamLeaderSidebarItems from "./teamLeaderSidebarItems";
import { apiRequest } from "../../api/client";
import "./CreateTeamOpportunity.css";

const initialOpportunity = {
  title: "",
  opportunityType: "Academic",
  deadline: "",
  description: "",
  goals: "",
};

const initialRole = {
  title: "",
  skills: "",
  numberOfMembers: 1,
};

function getToken() {
  return (
    localStorage.getItem("unilinkToken") ||
    sessionStorage.getItem("unilinkToken")
  );
}

export default function CreateTeamOpportunity() {
  const navigate = useNavigate();

  const [opportunity, setOpportunity] =
    useState(initialOpportunity);
  const [role, setRole] = useState(initialRole);
  const [roles, setRoles] = useState([]);
  const [message, setMessage] = useState("");

  const updateOpportunity = (event) => {
    const { name, value } = event.target;

    setOpportunity((current) => ({
      ...current,
      [name]: value,
    }));

    setMessage("");
  };

  const updateRole = (event) => {
    const { name, value } = event.target;

    setRole((current) => ({
      ...current,
      [name]:
        name === "numberOfMembers"
          ? Number(value)
          : value,
    }));

    setMessage("");
  };

  const addRole = () => {
    if (!role.title.trim() || !role.skills.trim()) {
      setMessage(
        "Enter the role title and required skills.",
      );
      return;
    }

    setRoles((current) => [
      ...current,
      {
        title: role.title.trim(),
        skills: role.skills.trim(),
        numberOfMembers: Number(
          role.numberOfMembers,
        ),
      },
    ]);

    setRole(initialRole);
    setMessage("");
  };

  const saveOpportunity = async (status) => {
    if (
      !opportunity.title.trim() ||
      !opportunity.description.trim() ||
      !opportunity.goals.trim() ||
      !opportunity.deadline ||
      roles.length === 0
    ) {
      setMessage(
        "Complete all fields and add at least one role.",
      );
      return;
    }

    try {
      await apiRequest("/api/team-opportunities", {
        method: "POST",
        token: getToken(),
        body: {
          title: opportunity.title.trim(),
          opportunityType:
            opportunity.opportunityType,
          deadline: opportunity.deadline,
          description:
            opportunity.description.trim(),
          goals: opportunity.goals.trim(),
          roles,
          status,
          course: "SWE 363",
          section: "F11",
        },
      });

      setMessage(
        status === "published"
          ? "Team opportunity published successfully."
          : "Draft saved successfully.",
      );

      navigate("/my-opportunities");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <DashboardLayout
      activeArea="Manage a Team"
      sidebarItems={teamLeaderSidebarItems}
    >
      <section className="team-opportunity-page">
        <header className="opportunity-page-heading">
          <div>
            <h1>Create Team Opportunity</h1>
            <p>
              Create an opportunity and find suitable
              students for your team.
            </p>
          </div>
        </header>

        {message && (
          <div className="form-message">{message}</div>
        )}

        <div className="opportunity-form-card">
          <div className="form-grid">
            <label>
              Title *
              <input
                name="title"
                value={opportunity.title}
                onChange={updateOpportunity}
                placeholder="Enter opportunity title"
              />
            </label>

            <label>
              Opportunity Type *
              <select
                name="opportunityType"
                value={opportunity.opportunityType}
                onChange={updateOpportunity}
              >
                <option value="Academic">Academic</option>
                <option value="Technology">
                  Technology
                </option>
                <option value="Student Activities">
                  Student Activities
                </option>
                <option value="Career Development">
                  Career Development
                </option>
                <option value="Hackathon">Hackathon</option>
                <option value="Competition">
                  Competition
                </option>
              </select>
            </label>

            <label>
              Deadline *
              <input
                type="date"
                name="deadline"
                value={opportunity.deadline}
                onChange={updateOpportunity}
              />
            </label>

            <label>
              Description *
              <textarea
                name="description"
                value={opportunity.description}
                onChange={updateOpportunity}
                rows="5"
              />
            </label>

            <label>
              Goals *
              <textarea
                name="goals"
                value={opportunity.goals}
                onChange={updateOpportunity}
                rows="5"
              />
            </label>
          </div>

          <h2>Required Roles</h2>

          <div className="form-grid">
            <label>
              Role Title *
              <input
                name="title"
                value={role.title}
                onChange={updateRole}
                placeholder="Frontend Developer"
              />
            </label>

            <label>
              Skills *
              <textarea
                name="skills"
                value={role.skills}
                onChange={updateRole}
                placeholder="React, communication"
              />
            </label>

            <label>
              Number of Members *
              <input
                type="number"
                min="1"
                name="numberOfMembers"
                value={role.numberOfMembers}
                onChange={updateRole}
              />
            </label>
          </div>

          <button
            type="button"
            className="outline-button"
            onClick={addRole}
          >
            Add Role
          </button>

          <div className="added-roles-list">
            {roles.map((item, index) => (
              <div
                className="added-role"
                key={`${item.title}-${index}`}
              >
                <strong>{item.title}</strong>
                <span>
                  {item.skills} —{" "}
                  {item.numberOfMembers} member(s)
                </span>
              </div>
            ))}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="outline-button"
              onClick={() => saveOpportunity("draft")}
            >
              Save Draft
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={() =>
                saveOpportunity("published")
              }
            >
              Publish Opportunity
            </button>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}