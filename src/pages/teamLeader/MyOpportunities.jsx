import { useEffect, useMemo, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";
import teamLeaderSidebarItems from "./teamLeaderSidebarItems";
import { apiRequest } from "../../api/client";
import "./MyOpportunities.css";

const tabs = ["All", "Drafts", "Published", "Withdrawn"];

function getToken() {
  return (
    localStorage.getItem("unilinkToken") ||
    sessionStorage.getItem("unilinkToken")
  );
}

function displayStatus(status) {
  if (status === "draft") return "Draft";
  if (status === "published") return "Published";
  if (status === "withdrawn") return "Withdrawn";
  return status;
}

export default function MyOpportunities() {
  const [rows, setRows] = useState([]);
  const [activeTab, setActiveTab] = useState("All");
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const [editForm, setEditForm] = useState(null);

  const loadOpportunities = async () => {
    try {
      setLoading(true);

      const result = await apiRequest(
        "/api/team-opportunities/mine",
        {
          token: getToken(),
        },
      );

      setRows(result.opportunities || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadOpportunities();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const filteredRows = useMemo(() => {
    if (activeTab === "All") {
      return rows;
    }

    const status =
      activeTab === "Drafts"
        ? "draft"
        : activeTab === "Published"
          ? "published"
          : "withdrawn";

    return rows.filter((item) => item.status === status);
  }, [activeTab, rows]);

  const openEdit = (opportunity) => {
    setSelected(opportunity);

    setEditForm({
      title: opportunity.title || "",
      opportunityType:
        opportunity.opportunityType || "Academic",
      deadline: opportunity.deadline
        ? opportunity.deadline.slice(0, 10)
        : "",
      description: opportunity.description || "",
      goals: opportunity.goals || "",
      roles: opportunity.roles || [],
      status: opportunity.status || "draft",
    });
  };

  const updateField = (event) => {
    const { name, value } = event.target;

    setEditForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const updateRole = (index, field, value) => {
    setEditForm((current) => ({
      ...current,
      roles: current.roles.map((role, roleIndex) =>
        roleIndex === index
          ? {
              ...role,
              [field]:
                field === "numberOfMembers"
                  ? Number(value)
                  : value,
            }
          : role,
      ),
    }));
  };

  const saveEdit = async () => {
    try {
      const result = await apiRequest(
        `/api/team-opportunities/${selected._id}`,
        {
          method: "PUT",
          token: getToken(),
          body: editForm,
        },
      );

      setRows((current) =>
        current.map((item) =>
          item._id === selected._id
            ? result.opportunity
            : item,
        ),
      );

      setSelected(null);
      setEditForm(null);
      setMessage("Team opportunity updated successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const withdrawOpportunity = async (id) => {
    try {
      const result = await apiRequest(
        `/api/team-opportunities/${id}/withdraw`,
        {
          method: "PATCH",
          token: getToken(),
        },
      );

      setRows((current) =>
        current.map((item) =>
          item._id === id ? result.opportunity : item,
        ),
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteOpportunity = async (id) => {
    if (!window.confirm("Delete this team opportunity?")) {
      return;
    }

    try {
      await apiRequest(`/api/team-opportunities/${id}`, {
        method: "DELETE",
        token: getToken(),
      });

      setRows((current) =>
        current.filter((item) => item._id !== id),
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <DashboardLayout
      activeArea="Manage a Team"
      sidebarItems={teamLeaderSidebarItems}
    >
      <section className="my-opportunities-page">
        <header className="opportunities-heading">
          <div>
            <h1>My Team Opportunities</h1>
            <p>
              Create and manage opportunities for your team.
            </p>
          </div>
        </header>

        <div className="opportunity-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={
                activeTab === tab ? "active" : ""
              }
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {message && (
          <p className="form-message">{message}</p>
        )}

        {loading ? (
          <p>Loading team opportunities...</p>
        ) : (
          <div className="opportunities-table-wrapper">
            <table className="opportunities-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredRows.map((opportunity) => (
                  <tr key={opportunity._id}>
                    <td className="title-cell">
                      {opportunity.title}
                    </td>

                    <td>
                      {opportunity.opportunityType}
                    </td>

                    <td>
                      {new Date(
                        opportunity.deadline,
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      <span
                        className={`status-badge status-${opportunity.status}`}
                      >
                        {displayStatus(opportunity.status)}
                      </span>
                    </td>

                    <td>
                      <div className="opportunity-actions">
                        <button
                          type="button"
                          onClick={() =>
                            openEdit(opportunity)
                          }
                        >
                          Edit
                        </button>

                        {opportunity.status ===
                          "published" && (
                          <button
                            type="button"
                            onClick={() =>
                              withdrawOpportunity(
                                opportunity._id,
                              )
                            }
                          >
                            Withdraw
                          </button>
                        )}

                        <button
                          type="button"
                          className="danger-action"
                          onClick={() =>
                            deleteOpportunity(
                              opportunity._id,
                            )
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredRows.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="empty-row"
                    >
                      No team opportunities found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {selected && editForm && (
          <div className="modal-backdrop">
            <div className="modal-card">
              <h2>Edit Team Opportunity</h2>

              <label>
                Title
                <input
                  name="title"
                  value={editForm.title}
                  onChange={updateField}
                />
              </label>

              <label>
                Deadline
                <input
                  type="date"
                  name="deadline"
                  value={editForm.deadline}
                  onChange={updateField}
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={updateField}
                />
              </label>

              <label>
                Goals
                <textarea
                  name="goals"
                  value={editForm.goals}
                  onChange={updateField}
                />
              </label>

              <h3>Roles</h3>

              {editForm.roles.map((role, index) => (
                <div className="form-grid" key={role._id || index}>
                  <input
                    value={role.title}
                    onChange={(event) =>
                      updateRole(
                        index,
                        "title",
                        event.target.value,
                      )
                    }
                  />

                  <input
                    value={role.skills}
                    onChange={(event) =>
                      updateRole(
                        index,
                        "skills",
                        event.target.value,
                      )
                    }
                  />

                  <input
                    type="number"
                    min="1"
                    value={role.numberOfMembers}
                    onChange={(event) =>
                      updateRole(
                        index,
                        "numberOfMembers",
                        event.target.value,
                      )
                    }
                  />
                </div>
              ))}

              <div className="modal-actions">
                <button
                  type="button"
                  className="primary-button"
                  onClick={saveEdit}
                >
                  Save Changes
                </button>

                <button
                  type="button"
                  className="outline-button"
                  onClick={() => {
                    setSelected(null);
                    setEditForm(null);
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