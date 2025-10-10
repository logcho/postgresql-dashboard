'use client';

import { useEffect, useState } from 'react';

interface Database {
  datname: string;
}

export default function DatabaseList() {
  const [databases, setDatabases] = useState<Database[]>([]);

  useEffect(() => {
    fetch('/api/databases')
      .then((res) => res.json())
      .then((data) => {
        if (data.databases && Array.isArray(data.databases)) {
          setDatabases(data.databases);
        } else {
          setDatabases([]);
        }
      })
      .catch(() => setDatabases([]));
  }, []);

  return (
    <div>
      <ul>
        {databases.map((db) => (
          <li key={db.datname}>{db.datname}</li>
        ))}
      </ul>
    </div>
  );
}
