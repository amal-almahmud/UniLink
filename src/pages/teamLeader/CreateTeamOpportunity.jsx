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
  members: 1,
};

function getToken() {
  return (
    localStorage.getItem("unilinkToken") ||
    sessionStorage.getItem("unilinkToken")
  );
}

export default function CreateTeamOpportunity() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [opportunity, setOpportunity] = useState(
    initialOpportunity,
  );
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
      [name]: value,
    }));

    setMessage("");
  };

  const isValid =
    opportunity.title.trim() &&
    opportunity.deadline &&
    opportunity.description.trim() &&
    opportunity.goals.trim();

  const saveOpportunity = async (status) => {
    if (!opportunity.title.trim()) {
      setMessage("Enter an opportunity title first.");
      return;
    }

    try {
      await apiRequest("/api/opportunities", {
        method: "POST",
        token: getToken(),
        body: {
          title: opportunity.title.trim(),
          description: `${opportunity.description.trim()}

Goals: ${opportunity.goals.trim()}`,
          category: "Academic",
          opportunityType: opportunity.opportunityType,
          registrationDeadline: opportunity.deadline,
          eventDate: opportunity.deadline,
          eventLocation: "KFUPM",
          academicLevel: "Both",
          officialSource: "https://www.kfupm.edu.sa",
          status,
        },
      });

      setMessage(
        status === "published"
          ? "Opportunity published successfully."
          : "Draft saved successfully.",
      );

      if (status === "published") {
        navigate("/my-opportunities");
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  const addRole = () => {
    if (!role.title.trim() || !role.skills.trim()) {
      setMessage("Enter a role title and required skills.");
      return;
    }

    setRoles((current) => [
      ...current,
      {
        ...role,
        members: Number(role.members),
      },
    ]);

    setRole(initialRole);
    setMessage("Role added successfully.");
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
              Create an opportunity and find suitable students
              for your team.
            </p>
          </div>

          <button
            className="outline-button"
            type="button"
            onClick={() => saveOpportunity("draft")}
          >
            Save as Draft
          </button>
        </header>

        <div className="opportunity-stepper">
          <button
            type="button"
            className={step === 1 ? "step-active" : ""}
            onClick={() => setStep(1)}
          >
            1 Opportunity Details
          </button>

          <button
            type="button"
            className={step === 2 ? "step-active" : ""}
            onClick={() =>
              isValid
                ? setStep(2)
                : setMessage(
                    "Complete the opportunity details first.",
                  )
            }
          >
            2 Required Roles
          </button>
        </div>

        {message && (
          <div className="form-message">{message}</div>
        )}

        {step === 1 && (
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
                  <option value="Technology">Technology</option>
                  <option value="Student Activities">
                    Student Activities
                  </option>
                  <option value="Career Development">
                    Career Development
                  </option>
                  <option value="Hackathon">Hackathon</option>
                  <option value="Competition">Competition</option>
                </select>
              </label>

              <label>
                Application Deadline *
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
                  placeholder="Describe the opportunity"
                  rows="5"
                />
              </label>

              <label>
                Goals *
                <textarea
                  name="goals"
                  value={opportunity.goals}
                  onChange={updateOpportunity}
                  placeholder="What should the team achieve?"
                  rows="5"
                />
              </label>
            </div>

            <div className="form-actions">
              <button
                className="primary-button"
                type="button"
                onClick={() =>
                  isValid
                    ? setStep(2)
                    : setMessage(
                        "Please complete all required fields.",
                      )
                }
              >
                Continue
              </button>

              <button
                className="outline-button"
                type="button"
                onClick={() => saveOpportunity("draft")}
              >
                Save as Draft
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="roles-form-card">
            <h2>Add the roles and skills your team needs.</h2>

            <div className="form-grid">
              <label>
                Role Title *
                <input
                  name="title"
                  value={role.title}
                  onChange={updateRole}
                  placeholder="e.g. UX Designer"
                />
              </label>

              <label>
                Required Skills *
                <textarea
                  name="skills"
                  value={role.skills}
                  onChange={updateRole}
                  placeholder="Figma, communication"
                  rows="4"
                />
              </label>

              <label>
                Number of Members
                <input
                  type="number"
                  min="1"
                  name="members"
                  value={role.members}
                  onChange={updateRole}
                />
              </label>
            </div>

            <button
              className="outline-button"
              type="button"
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
                    {item.skills} ({item.members} members)
                  </span>
                </div>
              ))}
            </div>

            <div className="form-actions">
              <button
                className="outline-button"
                type="button"
                onClick={() => setStep(1)}
              >
                Back
              </button>

              <button
                className="primary-button"
                type="button"
                onClick={() =>
                  roles.length
                    ? saveOpportunity("published")
                    : setMessage(
                        "Add at least one role before publishing.",
                      )
                }
              >
                Publish Opportunity
              </button>
            </div>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}