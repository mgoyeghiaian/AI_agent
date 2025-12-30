const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/$/, "") || "http://localhost:4000";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }

  return data;
}

export const api = {
  /*Agents*/

  getAgents: () => request("/api/agents"),

  createAgent: (payload) =>
    request("/api/agents", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updateAgent: (id, payload) =>
    request(`/api/agents/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  deleteAgent: (id) =>
    request(`/api/agents/${id}`, {
      method: "DELETE",
    }),

  /* Conversations*/

  getConversations: (agentId) =>
    request(`/api/conversations${agentId ? `?agentId=${agentId}` : ""}`),

  createConversation: (payload) =>
    request("/api/conversations", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  deleteConversation: (id) =>
    request(`/api/conversations/${id}`, {
      method: "DELETE",
    }),

  getMessages: (conversationId) =>
    request(`/api/conversations/${conversationId}/messages`),

  /*Chat*/

  chat: (conversationId, message) =>
    request(`/api/chat/conversations/${conversationId}`, {
      method: "POST",
      body: JSON.stringify({ message }),
    }),

  /*  Metrics (SSE) */

  metricsStreamUrl: () => `${API_BASE}/api/metrics/stream`,
};
