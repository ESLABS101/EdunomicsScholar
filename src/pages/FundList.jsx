import React, { useEffect, useState } from 'react';
import API from '../utils/api';   
import { Link } from 'react-router-dom';

export default function FundList() {
  const [funds, setFunds] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get('/fund/get-all');  // backend route adjusted
        setFunds(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const apply = async (fundId) => {
    try {
      const studentId = localStorage.getItem('applicantId');
      if (!studentId) return alert("Student not logged in");

      const message = prompt("Enter your message:") || '';
      const res = await API.post(`/fund/${fundId}/apply`, { studentId, message });

      alert("Applied successfully!");

      // update UI
      setFunds(prev => prev.map(f => f._id === fundId ? res.data.fund : f));

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Available Funds</h2>

      <Link to="/create-fund">Create Fund</Link>

      <div style={{ marginTop: 12 }}>
        {funds.length === 0 && <p>No funds created yet</p>}

        {funds.map(f => (
          <div key={f._id} style={{ border: '1px solid #ccc', padding: 12, marginBottom: 8 }}>
            <h3>{f.title}</h3>
            <p>{f.description}</p>
            <p><b>Amount Required:</b> {f.amountRequired}</p>
            <p><b>Donor:</b> {f.createdBy?.name || f.createdBy?.username || 'Anonymous'}</p>
            <p><b>Applicants:</b> {f.beneficiaries?.length || 0}</p>

            <button onClick={() => apply(f._id)}>Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}
