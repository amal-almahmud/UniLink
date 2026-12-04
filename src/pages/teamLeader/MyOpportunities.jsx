import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import DashboardLayout from "../../layouts/DashboardLayout";
import teamLeaderSidebarItems from "./teamLeaderSidebarItems";
import { apiRequest } from "../../api/client";
import "./MyOpportunities.css";

const tabs = ["All", "Drafts", "Open", "Withdrawn"];

function getToken() {
  return (
    localStorage.getItem("unilinkToken") ||
    sessionStorage.getItem("unilinkToken")
  );
}

function displayStatus(status) {
  if (status === "draft") return "Draft";
  if (status === "published") return "Open";
  if (status === "withdrawn") return "Withdrawn";
  return status;
}

export default function MyOpportunities() {
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [activeTab, setActiveTab] = useState("All");
  const [selectedOpportunity, setSelectedOpportunity] =
    useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const [editForm, setEditForm] = useState({
    title: "",
    opportunityType: "",
    description: "",
    registrationDeadline: "",
    eventDate: "",
    status: "draft",
  });

  const loadOpportunities = async () => {
    try {
      setLoading(true);
      setMessage("");

      const result = await apiRequest(
        "/api/opportunities/mine",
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

    const expectedStatus =
      activeTab === "Drafts"
        ? "draft"
        : activeTab === "Open"
          ? "published"
          : "withdrawn";

    return rows.filter(
      (opportunity) =>
        opportunity.status === expectedStatus,
    );
  }, [activeTab, rows]);

  const openEditModal = (opportunity) => {
    setSelectedOpportunity(opportunity);

    setEditForm({
      title: opportunity.title || "",
      opportunityType:
        opportunity.opportunityType || "Academic",
      description: opportunity.description || "",
      registrationDeadline: opportunity.registrationDeadline
        ? opportunity.registrationDeadline.slice(0, 10)
        : "",
      eventDate: opportunity.eventDate
        ? opportunity.eventDate.slice(0, 10)
        : "",
      status: opportunity.status || "draft",
    });
  };

  const closeEditModal = () => {
    setSelectedOpportunity(null);
    setMessage("");
  };

  const updateEditForm = (event) => {
    const { name, value } = event.target;

    setEditForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const saveEdit = async () => {
    try {
      const result = await apiRequest(
        `/api/opportunities/${selectedOpportunity._id}`,
        {
          method: "PUT",
          token: getToken(),
          body: {
            title: editForm.title,
            description: editForm.description,
            category: "Academic",
            opportunityType: editForm.opportunityType,
            registrationDeadline:
              editForm.registrationDeadline,
            eventDate: editForm.eventDate,
            eventLocation: "KFUPM",
            academicLevel: "Both",
            officialSource:
              "https://www.kfupm.edu.sa",
            status: editForm.status,
          },
        },
      );

      setRows((currentRows) =>
        currentRows.map((item) =>
          item._id === selectedOpportunity._id
            ? result.opportunity
            : item,
        ),
      );

      closeEditModal();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteOpportunity = async (id) => {
    const confirmed = window.confirm(
      "Delete this opportunity?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await apiRequest(`/api/opportunities/${id}`, {
        method: "DELETE",
        token: getToken(),
      });

      setRows((currentRows) =>
        currentRows.filter((item) => item._id !== id),
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  const withdrawOpportunity = async (id) => {
    try {
      const result = await apiRequest(
        `/api/opportunities/${id}/withdraw`,
        {
          method: "PATCH",
          token: getToken(),
        },
      );

      setRows((currentRows) =>
        currentRows.map((item) =>
          item._id === id ? result.opportunity : item,
        ),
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
            <h1>My Opportunities</h1>
            <p>
              Create, update, and manage your team
              opportunities.
            </p>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={() =>
              navigate("/create-team-opportunity")
            }
          >
            Create Opportunity
          </button>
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
          <p>Loading opportunities...</p>
        ) : (
          <div className="opportunities-table-wrapper">
            <table className="opportunities-table">
              <thead>
                <tr>
                  <th>Opportunity Title</th>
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
                      {opportunity.registrationDeadline
                        ? new Date(
                            opportunity.registrationDeadline,
                          ).toLocaleDateString()
                        : "—"}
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
                            openEditModal(opportunity)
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
                      No opportunities in this category.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {selectedOpportunity && (
          <div
            className="modal-backdrop"
            onClick={closeEditModal}
          >
            <div
              className="modal-card"
              onClick={(event) =>
                event.stopPropagation()
              }
            >
              <button
                type="button"
                className="modal-close"
                onClick={closeEditModal}
              >
                ×
              </button>

              <h2>Edit Opportunity</h2>

              <label>
                Title
                <input
                  name="title"
                  value={editForm.title}
                  onChange={updateEditForm}
                />
              </label>

              <label>
                Opportunity Type
                <select
                  name="opportunityType"
                  value={editForm.opportunityType}
                  onChange={updateEditForm}
                >
                  <option value="Academic">
                    Academic
                  </option>
                  <option value="Technology">
                    Technology
                  </option>
                  <option value="Student Activities">
                    Student Activities
                  </option>
                  <option value="Career Development">
                    Career Development
                  </option>
                  <option value="Hackathon">
                    Hackathon
                  </option>
                  <option value="Competition">
                    Competition
                  </option>
                </select>
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={updateEditForm}
                />
              </label>

              <label>
                Deadline
                <input
                  type="date"
                  name="registrationDeadline"
                  value={
                    editForm.registrationDeadline
                  }
                  onChange={updateEditForm}
                />
              </label>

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
                  onClick={closeEditModal}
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