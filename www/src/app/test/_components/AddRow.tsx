'use client';

import { useState } from 'react';

export default function AddRow() {
  const [dbName, setDbName] = useState('');
  const [tableName, setTableName] = useState('');
  const [fields, setFields] = useState<{ column: string; value: string }[]>([]);
  const [status, setStatus] = useState('');

  // Add a new column-value pair
  const addField = () => {
    setFields([...fields, { column: '', value: '' }]);
  };

  const handleFieldChange = (index: number, key: 'column' | 'value', value: string) => {
    const updated = [...fields];
    updated[index][key] = value;
    setFields(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Adding row...');

    // Convert array of { column, value } → object { col: val }
    const rowData: Record<string, string> = {};
    for (const f of fields) {
      if (f.column) rowData[f.column] = f.value;
    }

    try {
      const res = await fetch('/api/rows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dbName, tableName, rowData }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add row');

      setStatus(`✅ Row added successfully to '${tableName}'`);
    } catch (err: any) {
      setStatus(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-md max-w-md mx-auto mt-6">
      <h2 className="text-xl font-semibold mb-4">Add Row to Table</h2>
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

        {fields.map((field, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="text"
              placeholder="Column name"
              value={field.column}
              onChange={(e) => handleFieldChange(index, 'column', e.target.value)}
              className="w-1/2 border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Value"
              value={field.value}
              onChange={(e) => handleFieldChange(index, 'value', e.target.value)}
              className="w-1/2 border p-2 rounded"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addField}
          className="bg-gray-200 px-3 py-1 rounded text-sm"
        >
          ➕ Add Column
        </button>

        <button
          type="submit"
          className="bg-blue-500 text-white w-full p-2 rounded mt-2"
        >
          Submit Row
        </button>
      </form>

      {status && <p className="mt-3 text-sm">{status}</p>}
    </div>
  );
}
