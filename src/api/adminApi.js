// Base URL of the Django backend. Change this if your backend runs elsewhere.
const API_BASE = 'http://localhost:8000';

async function parseResponse(res) {
  const contentType = res.headers.get('content-type') || '';
  const body = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    const message =
      body?.detail ||
      (Array.isArray(body?.non_field_errors) && body.non_field_errors[0]) ||
      'Something went wrong. Please try again.';
    throw new Error(message);
  }

  return body;
}

// Logs an admin in. Rejects (with a clear message) if the account isn't staff/admin.
export async function adminLogin(username, password) {
  const res = await fetch(`${API_BASE}/api/accounts/admin/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  return parseResponse(res); // { access, refresh, user }
}

export async function fetchMe(token) {
  const res = await fetch(`${API_BASE}/api/accounts/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}

export async function fetchCustomers(token) {
  const res = await fetch(`${API_BASE}/api/accounts/admin/customers/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}

export async function fetchPolicies(token) {
  const res = await fetch(`${API_BASE}/api/accounts/admin/policies/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}

// Creates a new policy for a customer. Requires the logged-in admin's
// account to have profile.role of ADMIN or AGENT on the backend -- a
// plain staff account without that role will get a 403 here.
export async function createPolicy(token, payload) {
  const res = await fetch(`${API_BASE}/api/claims/policies/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function fetchClaims(token) {
  const res = await fetch(`${API_BASE}/api/accounts/admin/claims/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}

// NOTE: these two chatbot endpoints returned 404 in testing. The chatbot
// app's urls.py needs to be checked -- this fix assumes the same
// api/<app>/<path> pattern as accounts, but has not been confirmed.
export async function fetchChatConversations(token) {
  const res = await fetch(`${API_BASE}/api/chatbot/admin/conversations/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}

export async function fetchChatMessages(token, conversationId) {
  const res = await fetch(`${API_BASE}/api/chatbot/admin/conversations/${conversationId}/messages/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}
