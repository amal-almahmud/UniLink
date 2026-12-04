import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import teamSeekerSidebarItems from "./teamSeekerSidebarItems";
import { apiRequest } from "../../api/client";
import "./ApplyToTeam.css";

export default function ApplyToTeam() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const teamId = searchParams.get("team");

  const [teamResult, setTeamResult] = useState(null);
  const [formData, setFormData] = useState({
    role: "",
    motivation: "",
    experience: "",
    weeklyHours: "",
    agreement: false,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentResult = teamResult?.teamId === teamId ? teamResult : null;
  const team = currentResult?.team;
  const teamError = teamId ? currentResult?.error : "Choose a team first.";

  useEffect(() => {
    if (!teamId) return;

    let active = true;

    async function loadTeam() {
      try {
        const token =
          sessionStorage.getItem("unilinkToken") ||
          localStorage.getItem("unilinkToken");

        if (!token) throw new Error("Log in to apply to a team.");

        const { team } = await apiRequest(
          `/api/teams/${encodeURIComponent(teamId)}`,
          { token },
        );

        if (active) setTeamResult({ teamId, team });
      } catch (error) {
        if (active) setTeamResult({ teamId, error: error.message });
      }
    }

    loadTeam();

    return () => {
      active = false;
    };
  }, [teamId]);

  function goBack() {
    navigate(teamId ? `/team-details?id=${encodeURIComponent(teamId)}` : "/find-teams");
  }

  function updateField(event) {
    const { name, value, type, checked } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSubmitError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!team || submitting || submitted) return;

    setSubmitError("");
    const role = formData.role.trim();
    const motivation = formData.motivation.trim();
    const experience = formData.experience.trim();
    const weeklyHours = Number(formData.weeklyHours);
    const nextErrors = {};

    if (!role) nextErrors.role = "Please enter the role you want.";

    if (motivation.length < 30) {
      nextErrors.motivation =
        "Please write at least 30 characters about your motivation.";
    }

    if (!experience) {
      nextErrors.experience =
        "Please describe your relevant skills or experience.";
    }

    if (!Number.isInteger(weeklyHours) || weeklyHours < 1 || weeklyHours > 40) {
      nextErrors.weeklyHours = "Enter a whole number between 1 and 40.";
    }

    if (!formData.agreement) {
      nextErrors.agreement =
        "You must confirm that the information is accurate.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);

    try {
      const token =
        sessionStorage.getItem("unilinkToken") ||
        localStorage.getItem("unilinkToken");

      if (!token) throw new Error("Log in to apply to a team.");

      await apiRequest("/api/join-requests", {
        method: "POST",
        token,
        body: {
          teamId: team._id,
          role,
          motivation,
          experience,
          weeklyHours,
          agreement: formData.agreement,
        },
      });

      setSubmitted(true);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DashboardLayout
      activeArea="Find a Team"
      sidebarItems={teamSeekerSidebarItems}
    >
      <section className="apply-to-team-page">
        <button
          type="button"
          className="application-back-button"
          onClick={goBack}
        >
          <ArrowLeft size={18} />
          {teamId ? "Back to Team Details" : "Back to Teams"}
        </button>

        <header className="application-heading">
          <h1>Apply to Join a Team</h1>
          {team && (
            <p>
              Submit your application to join <strong>{team.teamName}</strong>.
            </p>
          )}
        </header>

        {teamError && <p role="alert">{teamError}</p>}
        {!team && !teamError && <p role="status">Loading team…</p>}

        {team && (
          <form
            className="team-application-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="application-form-section">
              <h2>Application Information</h2>

              <label className="application-field">
                <span>Preferred Role <b>*</b></span>
                <input
                  type="text"
                  name="role"
                  maxLength={100}
                  value={formData.role}
                  className={errors.role ? "field-error" : ""}
                  placeholder="For example: Frontend Developer"
                  onChange={updateField}
                />
                {errors.role && (
                  <small className="application-error">{errors.role}</small>
                )}
              </label>

              <label className="application-field">
                <span>Why do you want to join this team? <b>*</b></span>
                <textarea
                  name="motivation"
                  rows={5}
                  maxLength={500}
                  value={formData.motivation}
                  className={errors.motivation ? "field-error" : ""}
                  placeholder="Explain your interest and what you hope to contribute."
                  onChange={updateField}
                />
                <div className="field-helper-row">
                  {errors.motivation ? (
                    <small className="application-error">{errors.motivation}</small>
                  ) : (
                    <small>Minimum 30 characters</small>
                  )}
                  <small>{formData.motivation.length}/500</small>
                </div>
              </label>

              <label className="application-field">
                <span>Relevant Skills or Experience <b>*</b></span>
                <textarea
                  name="experience"
                  rows={4}
                  maxLength={400}
                  value={formData.experience}
                  className={errors.experience ? "field-error" : ""}
                  placeholder="Describe relevant courses, projects, or teamwork experience."
                  onChange={updateField}
                />
                {errors.experience && (
                  <small className="application-error">{errors.experience}</small>
                )}
              </label>

              <label className="application-field">
                <span>Available Hours Per Week <b>*</b></span>
                <input
                  type="number"
                  name="weeklyHours"
                  min={1}
                  max={40}
                  step={1}
                  value={formData.weeklyHours}
                  className={errors.weeklyHours ? "field-error" : ""}
                  placeholder="For example: 6"
                  onChange={updateField}
                />
                {errors.weeklyHours && (
                  <small className="application-error">{errors.weeklyHours}</small>
                )}
              </label>

              <label className="application-agreement">
                <input
                  type="checkbox"
                  name="agreement"
                  checked={formData.agreement}
                  onChange={updateField}
                />
                <span>
                  I confirm that the information in this application is
                  accurate and that I can commit to the team.
                </span>
              </label>

              {errors.agreement && (
                <small className="application-error">{errors.agreement}</small>
              )}
            </div>

            {submitError && (
              <p className="application-error" role="alert">{submitError}</p>
            )}

            <div className="application-form-actions">
              <button
                type="button"
                className="cancel-application-button"
                onClick={goBack}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="submit-application-button"
                disabled={submitting || submitted}
              >
                <Send size={18} />
                {submitting ? "Submitting…" : "Submit Application"}
              </button>
            </div>
          </form>
        )}
      </section>

      {submitted && team && (
        <div className="application-success-backdrop">
          <div
            className="application-success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-success-title"
          >
            <CheckCircle2 size={52} />
            <h2 id="application-success-title">Application Submitted</h2>
            <p>
              Your application to join {team.teamName} was submitted
              successfully. You can track its status from My Applications.
            </p>
            <button type="button" onClick={() => navigate("/my-applications")}>
              View My Applications
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}