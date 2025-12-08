'use client';

import { useState } from 'react';

export default function CreateTable() {
  const [dbName, setDbName] = useState('');
  const [tableName, setTableName] = useState('');
  const [columns, setColumns] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState('');

  const addColumn = () => {
    setColumns({
      ...columns,
      [`column${Object.keys(columns).length + 1}`]: 'TEXT',
    });
  };

  const handleColumnChange = (name: string, type: string) => {
    setColumns({ ...columns, [name]: type });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Creating table...');

    try {
      const res = await fetch('/api/tables', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dbName, tableName, columns }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to create table');
      setStatus(`✅ Table '${tableName}' created successfully`);
    } catch (err: any) {
      setStatus(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-md max-w-md mx-auto mt-6">
      <h2 className="text-xl font-semibold mb-4">Create New Table</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Database name"
          value={dbName}
          onChange={(e) => setDbName(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Table name"
          value={tableName}
          onChange={(e) => setTableName(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        {Object.entries(columns).map(([name, type]) => (
          <div key={name} className="flex gap-2">
            <input
              type="text"
              placeholder="Column name"
              value={name}
              onChange={(e) => {
                const newName = e.target.value;
                const updated = { ...columns };
                delete updated[name];
                updated[newName] = type;
                setColumns(updated);
              }}
              className="border p-2 rounded w-1/2"
            />
            <select
              value={type}
              onChange={(e) => handleColumnChange(name, e.target.value)}
              className="border p-2 rounded w-1/2"
            >
              <option value="TEXT">TEXT</option>
              <option value="INTEGER">INTEGER</option>
              <option value="BOOLEAN">BOOLEAN</option>
              <option value="DATE">DATE</option>
            </select>
          </div>
        ))}

        <button
          type="button"
          onClick={addColumn}
          className="bg-gray-200 px-3 py-1 rounded text-sm"
        >
          ➕ Add Column
        </button>

        <button
          type="submit"
          className="bg-blue-500 text-white w-full p-2 rounded mt-2"
        >
          Create Table
        </button>
      </form>

      {status && <p className="mt-3 text-sm">{status}</p>}
    </div>
  );
}
