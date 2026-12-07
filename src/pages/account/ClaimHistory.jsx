import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ClaimHistory() {
  const { claims } = useAuth();

  return (
    <div>
      <h1>Claim History</h1>
      <p>Track the status of claims you've filed with us.</p>

      {claims.length === 0 ? (
        <p>You haven't filed any claims yet. <Link to="/claims">File a claim</Link>.</p>
      ) : (
        <div className="table-wrap">
          <table className="account-table">
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Type</th>
                <th>Date Filed</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((c) => (
                <tr key={c.id}>
                  <td>{c.claim_number}</td>
                  <td>{c.title}</td>
                  <td>{c.date_filed}</td>
                  <td>
                    <span className={`status-pill ${c.status.toLowerCase()}`}>{c.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
