const API_BASE = "https://api.habeshamarket.com"; // change later if needed

export const apiGet = async (endpoint) => {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) throw new Error("GET request failed");
  return res.json();
};

export const apiPost = async (endpoint, data) => {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) throw new Error("POST request failed");
  return res.json();
};

export const apiDelete = async (endpoint) => {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "DELETE"
  });

  if (!res.ok) throw new Error("DELETE request failed");
  return res.json();
};