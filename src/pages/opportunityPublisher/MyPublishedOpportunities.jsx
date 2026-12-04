import { Link } from "react-router";
import { useState, useEffect } from "react";
import "./MyPublishedOpportunities.css";
import DashboardLayout from "../../layouts/DashboardLayout";
import opportunityPublisherSidebarItems from "./opportunityPublisherSidebarItems";
import {
  getPublisherOpportunities,
  deletePublisherOpportunity,
} from "./opportunityStorage";

function MyPublishedOpportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    async function loadOpportunities() {
      try {
        const data = await getPublisherOpportunities();

        setOpportunities(data);
      } catch (error) {
        setError(
          error.message || "Unable to retrieve opportunities."
        );
      } finally {
        setLoading(false);
      }
    }

    loadOpportunities();
  }, []);
  const handleDelete = async (id) => {
  if (deletingId !== null) {
    return;
  }

  const confirmed = window.confirm(
        "Are you sure you want to permanently delete this opportunity?"
    );

    if (!confirmed) {
        return;
    }

    setDeletingId(id);
    setDeleteError("");

    try {
        await deletePublisherOpportunity(id);

        setOpportunities((previous) =>
        previous.filter((opportunity) => opportunity.id !== id)
        );
    } catch (error) {
        console.error("Error deleting opportunity:", error);

        setDeleteError(
        error.message ||
        "Unable to delete opportunity. Please try again."
        );
    } finally {
        setDeletingId(null);
    }
  };
  const filteredOpportunities = opportunities.filter((opportunity) => {
    if (statusFilter === "all") {
      return true;
    }
    return opportunity.status === statusFilter;
  });
  
  return (
    <DashboardLayout
      sidebarItems={opportunityPublisherSidebarItems}
      activeArea="My Posted Opportunities"
    >
      <section className="publisher-opportunities-page">
        <h1>My Posted Opportunities</h1>
        <p>Manage your university announcements and drafts.</p>

        <p>Total Opportunities: {opportunities.length}</p>

        <div className="opportunities-filters">
        <button
            type="button"
            className={statusFilter === "all" ? "active" : ""}
            onClick={() => setStatusFilter("all")}
        >
            All
        </button>

        <button
            type="button"
            className={statusFilter === "published" ? "active" : ""}
            onClick={() => setStatusFilter("published")}
        >
            Published
        </button>

        <button
            type="button"
            className={statusFilter === "draft" ? "active" : ""}
            onClick={() => setStatusFilter("draft")}
        >
            Drafts
        </button>

        <button
        type="button"
        className={statusFilter === "withdrawn" ? "active" : ""}
        onClick={() => setStatusFilter("withdrawn")}
        >
        Withdrawn
        </button>

        </div>
        {deleteError && (
        <p role="alert">{deleteError}</p>
        )}
        <div className="opportunities-list">
          {loading ? (
          <p>Loading opportunities...</p>
         ) : error ? (
            <p role="alert">{error}</p>
         ) : filteredOpportunities.length === 0 ? (
            <p>No opportunities found. Create your first opportunity!</p>
         ) : (
            filteredOpportunities.map((opportunity) => (
            <div className="opportunity-card" key={opportunity.id}>
                <h3>{opportunity.title || "Untitled Opportunity"}</h3>

                <p>Category: {opportunity.category || "Not specified"}</p>

                <p>Event Date: {opportunity.eventDate || "Not specified"}</p>

                <p>Status: {opportunity.status}</p>
                <div className="opportunity-card-actions">
                <Link to={`/published-opportunity/${opportunity.id}`}>
                    View Details
                </Link>

                {opportunity.status !== "withdrawn" && (
                    <Link to={`/edit-published-opportunity/${opportunity.id}`}>
                    Edit
                    </Link>
                )}

                <button
                    type="button"
                    className="opportunity-delete-button"
                    onClick={() => handleDelete(opportunity.id)}
                    disabled={deletingId !== null}
                >
                    {deletingId === opportunity.id
                    ? "Deleting..."
                    : "Delete"}
                </button>
                </div>
            </div>
            ))
        )}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default MyPublishedOpportunities;
