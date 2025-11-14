import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import API from '../utils/api';  

export default function CreateFund() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const history = useHistory();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const createdBy = localStorage.getItem('donarId') || null;
      const payload = {
        title,
        description,
        amountRequired: Number(amount),
        deadline: deadline || null,
        createdBy,
      };

      // call backend route (matches server: POST /fund/create)
      await API.post('/fund/create', payload);

      alert('Fund created');
      history.push('/');
    } catch (err) {
      console.error('Create fund error:', err);
      alert(err.response?.data?.error || err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Create Funding (Donor)</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />
        <br />
        <input
          placeholder="Amount required"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <br />
        <br />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <br />
        <br />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
