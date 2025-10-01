'use client';

import { useState } from 'react';

export default function Greeting() {
  const [name, setName] = useState('');

  const handleClick = () => {
    alert(`Hello, ${name || 'Guest'}!`);
  };

  return (
    <div className="p-6 mt-8 border rounded-lg shadow-md max-w-sm mx-auto">
      <h2 className="text-2xl font-bold mb-4">Interactive Greeting</h2>
      <p className="text-gray-600 mb-4">This is a Client Component.</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="w-full px-3 py-2 border rounded-md mb-4"
      />
      <button
        onClick={handleClick}
        className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
      >
        Say Hello
      </button>
    </div>
  );
}
