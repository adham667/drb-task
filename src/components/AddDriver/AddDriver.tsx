import React, { useState } from 'react';
import './AddDriver.css';

const AddDriver: React.FC<{ onAdd?: (name: string) => void }> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd?.(name.trim());
      setSuccess(true);
      setName('');
      setTimeout(() => setSuccess(false), 2000);
    }
  };

  return (
    <div className="add-driver-form-container">
      <h2>Add Driver</h2>
      <form className="add-driver-form" onSubmit={handleSubmit}>
        <label>
          Name:
          <input value={name} onChange={e => setName(e.target.value)} required />
        </label>
        <button type="submit">Add Driver</button>
        {success && <div className="add-driver-success">Driver added!</div>}
      </form>
    </div>
  );
};

export default AddDriver;
