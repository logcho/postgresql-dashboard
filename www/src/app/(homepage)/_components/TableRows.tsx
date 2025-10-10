'use client';

import { useEffect, useState } from 'react';

interface Row {
  [key: string]: any;
}

interface TableRowsProps {
  dbName: string;
  tableName: string;
}

export default function TableRows({ dbName, tableName }: TableRowsProps) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setRows([]);

    fetch(`/api/rows?db=${dbName}&table=${tableName}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.rows && Array.isArray(data.rows)) setRows(data.rows);
        else setRows([]);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [dbName, tableName]);

  if (loading) return <p>Loading rows...</p>;
  if (error) return <p>Error: {error}</p>;
  if (rows.length === 0) return <p>No rows found.</p>;

  // Get all column names from the first row
  const columns = Object.keys(rows[0]);

  return (
    <div className="overflow-auto">
      <h3 className="text-lg font-bold mb-2">{tableName} Rows</h3>
      <table className="border-collapse border border-gray-300 min-w-full">
        <thead className="bg-gray-200">
          <tr>
            {columns.map((col) => (
              <th key={col} className="border border-gray-300 px-2 py-1 text-left">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {columns.map((col) => (
                <td key={col} className="border border-gray-300 px-2 py-1">
                  {row[col]?.toString() ?? ''}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
