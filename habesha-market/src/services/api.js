const API_BASE = "https://api.habeshamarket.com"; // change later if needed

class ApiError extends Error {
  constructor(message, { status, statusText, body } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.statusText = statusText;
    this.body = body;
  }
}

const parseBody = async (res) => {
  const contentType = res.headers.get("content-type") || "";
  try {
    return contentType.includes("application/json")
      ? await res.json()
      : await res.text();
  } catch {
    return null;
  }
};

const handleResponse = async (res, method) => {
  if (!res.ok) {
    const body = await parseBody(res);
    const serverMessage =
      body && typeof body === "object" ? body.message : body;
    throw new ApiError(
      serverMessage ||
        `${method} request failed (${res.status} ${res.statusText})`,
      { status: res.status, statusText: res.statusText, body }
    );
  }
  return res.json();
};

export const apiGet = async (endpoint) => {
  const res = await fetch(`${API_BASE}${endpoint}`);
  return handleResponse(res, "GET");
};

export const apiPost = async (endpoint, data) => {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return handleResponse(res, "POST");
};

export const apiDelete = async (endpoint) => {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "DELETE"
  });

  return handleResponse(res, "DELETE");
};

export { ApiError };
