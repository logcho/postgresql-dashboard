import { NextResponse } from 'next/server';
import { Pool } from 'pg';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const dbName = url.searchParams.get('db');
    const tableName = url.searchParams.get('table');

    if (!dbName || !tableName) {
      return NextResponse.json({ error: 'Missing db or table name' }, { status: 400 });
    }

    const pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: dbName,
      port: 5432,
    });

    const result = await pool.query(`SELECT * FROM ${tableName} LIMIT 50`);

    await pool.end();

    return NextResponse.json({ rows: result.rows });
  } catch (err: any) {
    console.error('Error fetching rows:', err);
    return NextResponse.json({ error: 'Failed to fetch rows' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { dbName, tableName, rowData } = await req.json();

    // ✅ Check inputs
    if (!dbName || !tableName || !rowData || typeof rowData !== 'object') {
      return NextResponse.json({ error: 'Missing dbName, tableName, or rowData' }, { status: 400 });
    }

    // ✅ Connect to the target database
    const pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: dbName,
      port: 5432,
    });

    // ✅ Build dynamic insert query
    const columns = Object.keys(rowData)
      .map((key) => `"${key}"`)
      .join(', ');

    const values = Object.values(rowData);
    const placeholders = values.map((_, i) => `$${i + 1}`).join(', ');

    const query = `INSERT INTO "${tableName}" (${columns}) VALUES (${placeholders})`;

    await pool.query(query, values);
    await pool.end();

    return NextResponse.json({ message: `Row added to '${tableName}' successfully` });
  } catch (err: any) {
    console.error('Error adding row:', err);
    return NextResponse.json({ error: 'Failed to add row' }, { status: 500 });
  }
}