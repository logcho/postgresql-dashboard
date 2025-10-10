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
