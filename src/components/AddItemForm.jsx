import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    if (!name.trim()) {
      setMessage('Name is required.');
      return;
    }
    try {
      await onAdd(name.trim());
      setName('');
      setMessage('');
    } catch {
      setMessage('Failed to add item.');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Add item</button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}