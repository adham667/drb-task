import React, { useState } from 'react';
import './AddRoute.css';

interface AddRouteProps {
  onAdd?: (name: string, date: string) => void;
}

const AddRoute: React.FC<AddRouteProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Get today's date in yyyy-mm-dd format
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const minDate = `${yyyy}-${mm}-${dd}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !date) return;
    if (date < minDate) {
      setError('Cannot add a route in the past.');
      return;
    }
    onAdd?.(name.trim(), date);
    setSuccess(true);
    setName('');
    setDate('');
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="add-route-form-container">
      <h2>Add Route</h2>
      <form className="add-route-form" onSubmit={handleSubmit}>
        <label>
          Name:
          <input value={name} onChange={e => setName(e.target.value)} required />
        </label>
        <label>
          Date:
          <input type="date" value={date} onChange={e => setDate(e.target.value)} required min={minDate} />
        </label>
  <button type="submit">Add Route</button>
  {error && <div className="add-route-error" style={{ color: 'red', marginTop: 8 }}>{error}</div>}
  {success && <div className="add-route-success">Route added!</div>}
      </form>
    </div>
  );
};

export default AddRoute;
