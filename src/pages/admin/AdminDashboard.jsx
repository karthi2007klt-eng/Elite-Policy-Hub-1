import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { fetchCustomers, fetchPolicies, fetchClaims, fetchChatConversations, fetchChatMessages, createPolicy } from '../../api/adminApi';

const EMPTY_POLICY_FORM = {
  policyholder: '',
  policy_type: 'HEALTH',
  coverage_amount: '',
  premium_amount: '',
  start_date: '',
  end_date: '',
  status: 'ACTIVE',
};

function generatePolicyNumber() {
  return `POL-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 900 + 100)}`;
}

const TABS = [
  { key: 'customers', label: 'Customers' },
  { key: 'policies', label: 'Policies' },
  { key: 'claims', label: 'Claims' },
  { key: 'chats', label: 'Chat Logs' },
];

export default function AdminDashboard() {
  const { adminUser, adminToken, logout } = useAdminAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('customers');
  const [customers, setCustomers] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showPolicyForm, setShowPolicyForm] = useState(false);
  const [policyForm, setPolicyForm] = useState(EMPTY_POLICY_FORM);
  const [policySubmitting, setPolicySubmitting] = useState(false);
  const [policyFormError, setPolicyFormError] = useState('');

  const [selectedConversation, setSelectedConversation] = useState(null);
  const [conversationMessages, setConversationMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messagesError, setMessagesError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      setLoading(true);
      setError('');
      try {
        // Promise.allSettled (not Promise.all) so that the chatbot's
        // conversations endpoint -- which currently 404s, a known
        // unfixed backend gap -- doesn't wipe out the customers/
        // policies/claims data that loaded successfully.
        const [customersResult, policiesResult, claimsResult, conversationsResult] = await Promise.allSettled([
          fetchCustomers(adminToken),
          fetchPolicies(adminToken),
          fetchClaims(adminToken),
          fetchChatConversations(adminToken),
        ]);

        if (!cancelled) {
          if (customersResult.status === 'fulfilled') setCustomers(customersResult.value);
          if (policiesResult.status === 'fulfilled') setPolicies(policiesResult.value);
          if (claimsResult.status === 'fulfilled') setClaims(claimsResult.value);
          if (conversationsResult.status === 'fulfilled') {
            setConversations(conversationsResult.value);
          } else {
            // Don't surface this as a page-wide error -- it's expected
            // until the chatbot app's urls.py is fixed. The Chat Logs
            // tab will just show an empty list.
            console.warn('Chat conversations failed to load:', conversationsResult.reason?.message);
          }

          // Only show the big error banner if something customers/
          // policies/claims actually depend on failed.
          const criticalFailure = [customersResult, policiesResult, claimsResult].find(
            (r) => r.status === 'rejected'
          );
          if (criticalFailure) setError(criticalFailure.reason?.message || 'Something went wrong. Please try again.');
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadAll();
    return () => {
      cancelled = true;
    };
  }, [adminToken]);

  const summary = useMemo(
    () => [
      { label: 'Total Customers', value: customers.length, icon: '👥' },
      { label: 'Total Policies', value: policies.length, icon: '📄' },
      { label: 'Total Claims', value: claims.length, icon: '🗂️' },
      { label: 'Chat Conversations', value: conversations.length, icon: '💬' },
    ],
    [customers, policies, claims, conversations]
  );

  const openConversation = async (conversation) => {
    setSelectedConversation(conversation);
    setConversationMessages([]);
    setMessagesError('');
    setMessagesLoading(true);
    try {
      const data = await fetchChatMessages(adminToken, conversation.id);
      setConversationMessages(data);
    } catch (err) {
      setMessagesError(err.message);
    } finally {
      setMessagesLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handlePolicyFormChange = (field) => (e) => {
    setPolicyForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleCreatePolicy = async (e) => {
    e.preventDefault();
    setPolicyFormError('');

    if (
      !policyForm.policyholder ||
      !policyForm.coverage_amount ||
      !policyForm.premium_amount ||
      !policyForm.start_date ||
      !policyForm.end_date
    ) {
      setPolicyFormError('Please fill in every field.');
      return;
    }

    setPolicySubmitting(true);
    try {
      const newPolicy = await createPolicy(adminToken, {
        policy_number: generatePolicyNumber(),
        policyholder: Number(policyForm.policyholder),
        policy_type: policyForm.policy_type,
        coverage_amount: policyForm.coverage_amount,
        premium_amount: policyForm.premium_amount,
        start_date: policyForm.start_date,
        end_date: policyForm.end_date,
        status: policyForm.status,
      });

      // The policies list (from /admin/policies/) shows policyholder__username,
      // but the create response only gives us the id -- so look up the name
      // from the customers we already have loaded rather than refetching.
      const holder = customers.find((c) => c.id === newPolicy.policyholder);
      setPolicies((prev) => [
        {
          ...newPolicy,
          policyholder__username: holder ? holder.username : newPolicy.policyholder,
        },
        ...prev,
      ]);

      setPolicyForm(EMPTY_POLICY_FORM);
      setShowPolicyForm(false);
    } catch (err) {
      setPolicyFormError(err.message);
    } finally {
      setPolicySubmitting(false);
    }
  };

  return (
    <section className="section admin-dashboard-section">
      <div className="container">
        <div className="admin-dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Signed in as {adminUser?.username}</p>
          </div>
          <button className="btn secondary" onClick={handleLogout} type="button">
            Logout
          </button>
        </div>

        <div className="cards admin-summary-cards">
          {summary.map((s) => (
            <article className="card" key={s.label}>
              <div className="icon">{s.icon}</div>
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </article>
          ))}
        </div>

        <div className="admin-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`admin-tab${activeTab === tab.key ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading && <p>Loading data...</p>}
        {error && <p className="admin-login-error">{error}</p>}

        {!loading && !error && activeTab === 'customers' && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Name</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.username}</td>
                    <td>{c.email}</td>
                    <td>{[c.first_name, c.last_name].filter(Boolean).join(' ') || '—'}</td>
                    <td>{new Date(c.date_joined).toLocaleDateString()}</td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr>
                    <td colSpan={5}>No customers yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && activeTab === 'policies' && (
          <div className="admin-table-wrap">
            <div className="admin-policy-form-toggle">
              <button
                type="button"
                className="btn"
                onClick={() => setShowPolicyForm((s) => !s)}
              >
                {showPolicyForm ? 'Cancel' : '+ Add Policy'}
              </button>
            </div>

            {showPolicyForm && (
              <form className="admin-policy-form" onSubmit={handleCreatePolicy}>
                {policyFormError && <p className="admin-login-error">{policyFormError}</p>}

                <div className="form-field">
                  <label htmlFor="policy-holder">Customer</label>
                  <select
                    id="policy-holder"
                    value={policyForm.policyholder}
                    onChange={handlePolicyFormChange('policyholder')}
                  >
                    <option value="">Select a customer...</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.username} ({c.email})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="policy-type">Policy Type</label>
                  <select
                    id="policy-type"
                    value={policyForm.policy_type}
                    onChange={handlePolicyFormChange('policy_type')}
                  >
                    <option value="HEALTH">Health</option>
                    <option value="AUTO">Auto</option>
                    <option value="LIFE">Life</option>
                    <option value="PROPERTY">Property</option>
                    <option value="TRAVEL">Travel</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="policy-coverage">Coverage Amount (₹)</label>
                  <input
                    id="policy-coverage"
                    type="number"
                    min="0"
                    value={policyForm.coverage_amount}
                    onChange={handlePolicyFormChange('coverage_amount')}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="policy-premium">Premium Amount (₹)</label>
                  <input
                    id="policy-premium"
                    type="number"
                    min="0"
                    value={policyForm.premium_amount}
                    onChange={handlePolicyFormChange('premium_amount')}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="policy-start">Start Date</label>
                  <input
                    id="policy-start"
                    type="date"
                    value={policyForm.start_date}
                    onChange={handlePolicyFormChange('start_date')}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="policy-end">End Date</label>
                  <input
                    id="policy-end"
                    type="date"
                    value={policyForm.end_date}
                    onChange={handlePolicyFormChange('end_date')}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="policy-status">Status</label>
                  <select
                    id="policy-status"
                    value={policyForm.status}
                    onChange={handlePolicyFormChange('status')}
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="EXPIRED">Expired</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>

                <button type="submit" className="btn" disabled={policySubmitting}>
                  {policySubmitting ? 'Creating...' : 'Create Policy'}
                </button>
              </form>
            )}

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Policy #</th>
                  <th>Policyholder</th>
                  <th>Type</th>
                  <th>Coverage</th>
                  <th>Premium</th>
                  <th>Status</th>
                  <th>Ends</th>
                </tr>
              </thead>
              <tbody>
                {policies.map((p) => (
                  <tr key={p.id}>
                    <td>{p.policy_number}</td>
                    <td>{p.policyholder__username}</td>
                    <td>{p.policy_type}</td>
                    <td>₹{Number(p.coverage_amount).toLocaleString()}</td>
                    <td>₹{Number(p.premium_amount).toLocaleString()}</td>
                    <td>
                      <span className={`admin-status admin-status-${p.status.toLowerCase()}`}>
                        {p.status}
                      </span>
                    </td>
                    <td>{p.end_date}</td>
                  </tr>
                ))}
                {policies.length === 0 && (
                  <tr>
                    <td colSpan={7}>No policies yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && activeTab === 'claims' && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Claim #</th>
                  <th>Title</th>
                  <th>Claimant</th>
                  <th>Policy</th>
                  <th>Amount Claimed</th>
                  <th>Amount Approved</th>
                  <th>Status</th>
                  <th>Filed</th>
                  <th>Documents</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((c) => (
                  <tr key={c.id}>
                    <td>{c.claim_number}</td>
                    <td>{c.title}</td>
                    <td>{c.claimant__username}</td>
                    <td>{c.policy__policy_number}</td>
                    <td>₹{Number(c.amount_claimed).toLocaleString()}</td>
                    <td>{c.amount_approved ? `₹${Number(c.amount_approved).toLocaleString()}` : '—'}</td>
                    <td>
                      <span className={`admin-status admin-status-${c.status.toLowerCase()}`}>
                        {c.status}
                      </span>
                    </td>
                    <td>{new Date(c.date_filed).toLocaleDateString()}</td>
                    <td>
                      {c.documents && c.documents.length > 0 ? (
                        c.documents.map((doc, i) => (
                          <a
                            key={doc.id}
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ display: 'block' }}
                          >
                            View file{c.documents.length > 1 ? ` ${i + 1}` : ''}
                          </a>
                        ))
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                ))}
                {claims.length === 0 && (
                  <tr>
                    <td colSpan={9}>No claims yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
        {!loading && !error && activeTab === 'chats' && (
          <div className="admin-chat-logs">
            <div className="admin-table-wrap admin-chat-list">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Started</th>
                    <th>Customer</th>
                    <th>Messages</th>
                    <th>First Question</th>
                  </tr>
                </thead>
                <tbody>
                  {conversations.map((c) => (
                    <tr
                      key={c.id}
                      onClick={() => openConversation(c)}
                      className={selectedConversation?.id === c.id ? 'selected' : ''}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>{new Date(c.started_at).toLocaleString()}</td>
                      <td>{c.username || 'Anonymous visitor'}</td>
                      <td>{c.message_count}</td>
                      <td>{c.preview || '—'}</td>
                    </tr>
                  ))}
                  {conversations.length === 0 && (
                    <tr>
                      <td colSpan={4}>No chat conversations yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {selectedConversation && (
              <div className="admin-chat-thread">
                <h3>
                  Conversation with {selectedConversation.username || 'Anonymous visitor'}
                </h3>
                {messagesLoading && <p>Loading messages...</p>}
                {messagesError && <p className="admin-login-error">{messagesError}</p>}
                {!messagesLoading && !messagesError && (
                  <div className="chat-body admin-chat-body">
                    {conversationMessages.map((m, i) => (
                      <div key={i} className={`chat-bubble ${m.role}`}>
                        {m.content}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
