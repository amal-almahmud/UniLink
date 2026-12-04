import { useState, useEffect } from "react";
import { apiRequest } from "../../api/client";
import {
  Bookmark,
  Compass,
  FileText,
  Plus,
  Search,
  Send,
  UserSearch,
  UsersRound,
} from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Textarea from "../../components/common/Textarea";
import Button from "../../components/common/Button";
import "./Profile.css";

const sidebarItemsByArea = {
  "Find a Team": [
    {
      label: "Browse Opportunities",
      to: "/opportunities",
      icon: Compass,
    },
    {
      label: "Saved Opportunities",
      to: "/saved-opportunities",
      icon: Bookmark,
    },
    {
      label: "Find a Team",
      to: "/find-team",
      icon: UsersRound,
    },
    {
      label: "Looking for a Team",
      to: "/looking-for-team",
      icon: Search,
    },
    {
      label: "My Applications and Invitations",
      to: "/applications",
      icon: FileText,
    },
  ],

  "Manage a Team": [
    {
      label: "Create Team Opportunity",
      to: "/create-team-opportunity",
      icon: Plus,
    },
    {
      label: "My Opportunities",
      to: "/my-opportunities",
      icon: FileText,
    },
    {
      label: "Applications Management",
      to: "/applications-management",
      icon: UsersRound,
    },
    {
      label: "My Team",
      to: "/my-team",
      icon: UserSearch,
    },
    {
      label: "Team Updates",
      to: "/team-updates",
      icon: Send,
    },
  ],

  "Publish an Opportunity": [
    {
      label: "Browse Opportunities",
      to: "/opportunities",
      icon: Compass,
    },
    {
      label: "Check Existing Opportunities",
      to: "/existing-opportunities",
      icon: Search,
    },
    {
      label: "Post University Opportunity",
      to: "/publish-opportunity",
      icon: Plus,
    },
    {
      label: "My Posted Opportunities",
      to: "/posted-opportunities",
      icon: FileText,
    },
  ],
};

const majorOptions = [
  { value: "accounting", label: "Accounting" },
  { value: "accounting-corporate-finance", label: "Accounting and Corporate Finance" },
  { value: "actuarial-science-financial-mathematics", label: "Actuarial Science and Financial Mathematics" },
  { value: "aerospace-engineering", label: "Aerospace Engineering" },
  { value: "applied-mathematics-ai", label: "Applied Mathematics and AI" },
  { value: "architecture", label: "Architecture" },
  { value: "architectural-engineering", label: "Architectural Engineering" },
  { value: "artificial-intelligence-cybersecurity", label: "Artificial Intelligence and Cybersecurity" },
  { value: "bioengineering", label: "Bioengineering" },
  { value: "business-analytics-ai", label: "Business Analytics and Artificial Intelligence" },
  { value: "chemical-engineering", label: "Chemical Engineering" },
  { value: "chemistry", label: "Chemistry" },
  { value: "civil-engineering", label: "Civil Engineering" },
  { value: "computer-engineering", label: "Computer Engineering" },
  { value: "computer-science", label: "Computer Science" },
  { value: "control-instrumentation-engineering", label: "Control and Instrumentation Engineering" },
  { value: "data-science-engineering", label: "Data Science and Engineering" },
  { value: "digital-social-media-marketing", label: "Digital and Social Media Marketing" },
  { value: "electrical-engineering", label: "Electrical Engineering" },
  { value: "electrical-engineering-physics", label: "Electrical Engineering and Physics" },
  { value: "environmental-science-engineering", label: "Environmental Science and Engineering" },
  { value: "finance", label: "Finance" },
  { value: "finance-financial-engineering", label: "Finance and Financial Engineering" },
  { value: "fintech-entrepreneurship", label: "FinTech and Entrepreneurship" },
  { value: "geology", label: "Geology" },
  { value: "geophysics", label: "Geophysics" },
  { value: "human-resource-management", label: "Human Resource Management" },
  { value: "industrial-systems-engineering", label: "Industrial and Systems Engineering" },
  { value: "integrated-design", label: "Integrated Design" },
  { value: "management", label: "Management" },
  { value: "management-information-systems", label: "Management Information Systems" },
  { value: "marketing", label: "Marketing" },
  { value: "materials-science-engineering", label: "Materials Science and Engineering" },
  { value: "mathematics", label: "Mathematics" },
  { value: "mechanical-engineering", label: "Mechanical Engineering" },
  { value: "mining-science-engineering", label: "Mining Science and Engineering" },
  { value: "operations-supply-chain", label: "Operations and Supply Chain" },
  { value: "petroleum-engineering", label: "Petroleum Engineering" },
  { value: "physics", label: "Physics" },
  { value: "semiconductor-design-engineering", label: "Semiconductor Design and Engineering" },
  { value: "smart-sustainable-cities", label: "Smart and Sustainable Cities" },
  { value: "software-engineering", label: "Software Engineering" },
  { value: "information-systems", label: "Information Systems" },
  { value: "industrial-engineering", label: "Industrial Engineering" },
];
function normalizeMajor(major) {
  if (!major) return "";

  const normalized = major.trim().toLowerCase();

  const match = majorOptions.find(
    (option) =>
      option.value === normalized ||
      option.label.toLowerCase() === normalized
  );

  return match ? match.value : major;
}
function Profile({ userName = "Student Name" }) {
  const [activeArea, setActiveArea] = useState("Find a Team");

  const [formData, setFormData] = useState({
    fullName: userName === "Student Name" ? "" : userName,
    email: "",
    major: "",
    skills: "",
    interests: "",
    experience: "",
  });

  const [errors, setErrors] = useState({});
  const [savedProfile, setSavedProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [apiError, setApiError] = useState("");
  useEffect(() => {
    async function loadProfile() {
      try {
        const token =
          sessionStorage.getItem("unilinkToken") ||
          localStorage.getItem("unilinkToken");

        const result = await apiRequest("/api/users/me", {
          token,
        });

        const profile = {
          fullName: result.user.fullName || "",
          email: result.user.email || "",
          major: normalizeMajor(result.user.major),
          skills: result.user.skills || "",
          interests: result.user.interests || "",
          experience: result.user.experience || "",
        };

        setFormData(profile);
        setSavedProfile(profile);
      } catch (error) {
        setApiError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  const sidebarItems = sidebarItemsByArea[activeArea];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const validationErrors = {};

    if (!formData.fullName.trim()) {
      validationErrors.fullName = "Full name is required.";
    }

    if (!formData.email.trim()) {
      validationErrors.email = "University email is required.";
    } else if (!formData.email.endsWith("@kfupm.edu.sa")) {
      validationErrors.email =
        "Please enter a valid KFUPM university email.";
    }

    if (!formData.major) {
      validationErrors.major = "Please select your major.";
    }

    if (!formData.skills.trim()) {
      validationErrors.skills = "Please enter at least one skill.";
    }

    if (!formData.interests.trim()) {
      validationErrors.interests = "Please enter your interests.";
    }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading || saving || !savedProfile) {
      return;
    }

    setMessage("");
    setApiError("");

    if (!validateForm()) {
      return;
    }

    setSaving(true);

    try {
      const token =
        sessionStorage.getItem("unilinkToken") ||
        localStorage.getItem("unilinkToken");

      const result = await apiRequest("/api/users/me", {
        method: "PUT",
        token,
        body: {
          fullName: formData.fullName,
          major: formData.major,
          skills: formData.skills,
          interests: formData.interests,
          experience: formData.experience,
        },
      });

      const updatedProfile = {
        fullName: result.user.fullName || "",
        email: result.user.email || "",
        major: normalizeMajor(result.user.major),
        skills: result.user.skills || "",
        interests: result.user.interests || "",
        experience: result.user.experience || "",
      };

      setFormData(updatedProfile);
      setSavedProfile(updatedProfile);
      setMessage("Profile updated successfully.");
    } catch (error) {
      setApiError(error.message);
    } finally {
      setSaving(false);
    }
  };

    const handleCancel = () => {
    if (savedProfile && !saving) {
      setFormData({ ...savedProfile });
    }

    setErrors({});
    setMessage("");
    setApiError("");
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      activeArea={activeArea}
      onAreaChange={setActiveArea}
      studentName={userName}
    >
      <section className="profile-page">
        <header className="profile-heading">
          <h1>My Profile</h1>

          <p>
            Keep your information complete so team leaders can understand
            your fit.
          </p>
        </header>
        {loading && <p>Loading profile...</p>}
        {message && (
          <p style={{ color: "green" }}>{message}</p>
        )}

        {apiError && (
          <p style={{ color: "red" }}>{apiError}</p>
        )}
        <form className="profile-form" onSubmit={handleSubmit} noValidate>
          <div className="profile-grid">
            <Input
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              error={errors.fullName}
            />

            <Input
              label="University Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              readOnly
              error={errors.email}
            />

            <Select
              label="Major"
              name="major"
              value={formData.major}
              onChange={handleChange}
              options={majorOptions}
              placeholder="Select major"
              required
              error={errors.major}
            />

            <Textarea
              label="Skills"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              required
              error={errors.skills}
              rows={3}
            />

            <Textarea
              label="Interests"
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              required
              error={errors.interests}
              rows={4}
            />

            <Textarea
              label="Relevant Experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <p className="profile-note">
            Required field warnings appear directly below invalid inputs.
          </p>

          <div className="profile-actions">
            <Button
              type="submit"
              disabled={loading || saving || !savedProfile}
            >
              {saving ? "Saving..." : "Save Profile"}
            </Button>

            <button
              className="profile-cancel"
              type="button"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default Profile;