'use client';

import { useEffect, useState } from 'react';

interface Table {
  table_name: string;
}

interface TableListProps {
  dbName: string;
}

export default function TableList({ dbName }: TableListProps) {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setTables([]);

    fetch(`/api/tables?db=${dbName}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.tables && Array.isArray(data.tables)) {
          setTables(data.tables);
        } else {
          setTables([]);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [dbName]);

  if (loading) return <p>Loading tables...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Tables in {dbName}</h2>
      <ul>
        {tables.map((table) => (
          <li key={table.table_name}>{table.table_name}</li>
        ))}
      </ul>
    </div>
  );
}
