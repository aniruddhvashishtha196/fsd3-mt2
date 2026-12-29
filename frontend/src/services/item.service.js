const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }
  return result;
}

export const getItems = (params = {}) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) query.set(key, value);
  });
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return request(`/items${suffix}`);
};

export const getItem = (id) => request(`/items/${id}`);

export const createItem = (data) =>
  request("/items", { method: "POST", body: JSON.stringify(data) });

export const updateItem = (id, data) =>
  request(`/items/${id}`, { method: "PUT", body: JSON.stringify(data) });

export const deleteItem = (id) =>
  request(`/items/${id}`, { method: "DELETE" });
