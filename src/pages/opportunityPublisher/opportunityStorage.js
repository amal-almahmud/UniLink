const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const API_URL = `${API_BASE_URL}/api/opportunities`;
function getToken() {
  return sessionStorage.getItem("unilinkToken") ||
         localStorage.getItem("unilinkToken");
}

async function apiRequest(path = "", options = {}) {
  const token = getToken();

  if (!token) {
    throw new Error("Authentication is required.");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(
      data.message || "Something went wrong."
    );

    error.details = data.errors || {};
    error.status = response.status;

    throw error;
  }

  return data;
}

function formatOpportunity(opportunity) {
  return {
    ...opportunity,
    id: opportunity._id,
    eventDate: opportunity.eventDate
      ? opportunity.eventDate.slice(0, 10)
      : "",
    registrationDeadline: opportunity.registrationDeadline
      ? opportunity.registrationDeadline.slice(0, 10)
      : "",
  };
}

export async function getPublisherOpportunities() {
  const data = await apiRequest("/mine");

  return data.opportunities.map(formatOpportunity);
}

export async function searchPublisherOpportunities(filters = {}) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(filters)) {
    if (value) {
      params.set(key, value);
    }
  }

  const data = await apiRequest(`?${params.toString()}`);

  return data.opportunities.map(formatOpportunity);
}

export async function getPublisherOpportunityById(id) {
  const data = await apiRequest(`/${id}`);

  return formatOpportunity(data.opportunity);
}

export async function savePublisherOpportunity(formData, status) {
  const data = await apiRequest("", {
    method: "POST",
    body: JSON.stringify({
      ...formData,
      status,
    }),
  });

  return formatOpportunity(data.opportunity);
}

export async function updatePublisherOpportunity(id, updatedData) {
  const data = await apiRequest(`/${id}`, {
    method: "PUT",
    body: JSON.stringify(updatedData),
  });

  return formatOpportunity(data.opportunity);
}

export async function withdrawPublisherOpportunity(id) {
  const data = await apiRequest(`/${id}/withdraw`, {
    method: "PATCH",
  });

  return formatOpportunity(data.opportunity);
}

export async function deletePublisherOpportunity(id) {
  return await apiRequest(`/${id}`, {
    method: "DELETE",
  });
}