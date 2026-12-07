const API_BASE = 'http://localhost:8000';

async function parseResponse(res) {
  const contentType = res.headers.get('content-type') || '';
  const body = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    const message =
      body?.detail ||
      (typeof body?.error === 'string' && body.error) ||
      (Array.isArray(body?.error) && body.error[0]) ||
      body?.policy?.[0] ||
      (Array.isArray(body?.non_field_errors) && body.non_field_errors[0]) ||
      (body && Object.values(body).find((v) => Array.isArray(v) && v.length)?.[0]) ||
      'Something went wrong. Please try again.';
    throw new Error(message);
  }

  return body;
}

export async function registerCustomer(username, email, password) {
  const res = await fetch(`${API_BASE}/api/accounts/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  return parseResponse(res); // { access, refresh, user }
}

export async function customerLogin(username, password) {
  const res = await fetch(`${API_BASE}/api/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  return parseResponse(res); // { access, refresh }
}

export async function fetchMe(token) {
  const res = await fetch(`${API_BASE}/api/accounts/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}

// The policies endpoint currently returns every policy (a known gap in the
// backend, not something we introduced) so we filter down to the logged-in
// user's own ones here, and follow pagination if there's more than one page.
export async function fetchMyPolicies(token, userId) {
  let url = `${API_BASE}/api/claims/policies/`;
  const mine = [];

  while (url) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    const data = await parseResponse(res);
    const page = Array.isArray(data) ? data : data.results || [];
    mine.push(...page.filter((p) => p.policyholder === userId));
    url = Array.isArray(data) ? null : data.next;
  }

  return mine;
}

// The claims endpoint returns every claim to any authenticated user, so we
// filter down to the logged-in user's own ones here, and follow pagination.
export async function fetchMyClaims(token, userId) {
  let url = `${API_BASE}/api/claims/claims/`;
  const mine = [];

  while (url) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    const data = await parseResponse(res);
    const page = Array.isArray(data) ? data : data.results || [];
    mine.push(...page.filter((c) => c.claimant === userId));
    url = Array.isArray(data) ? null : data.next;
  }

  return mine;
}

export async function createClaim(token, payload) {
  const res = await fetch(`${API_BASE}/api/claims/claims/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function uploadClaimDocument(token, claimId, file) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${API_BASE}/api/claims/claims/${claimId}/upload_document/`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  return parseResponse(res);
}

// A logged-in customer adds a policy for themselves. The backend sets the
// owner, status and policy number, so only the policy details are sent.
export async function createMyPolicy(token, payload) {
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
