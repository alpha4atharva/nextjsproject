'use client';

import { useState } from 'react';

export default function AddUserForm() {
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // INTEGRATION: Sending the data to your API
    const response = await fetch('/api/users', {
      method: 'POST', // Specifying the method
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, email: `${name.toLowerCase()}@example.com` }),
    });

    if (response.ok) {
      alert("User added successfully!");
      setName(''); // Clear the input
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <input 
        type="text" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Enter Name"
        className="border p-2 mr-2"
      />
      <button type="submit" className="bg-blue-500 text-white p-2">Add User</button>
    </form>
  );
}