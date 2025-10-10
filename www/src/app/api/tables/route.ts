import { NextResponse } from 'next/server';
import { Pool } from 'pg';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const dbName = url.searchParams.get('db'); 

    if (!dbName) {
      return NextResponse.json({ error: 'Missing database name' }, { status: 400 });
    }

    const pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: dbName,
      port: 5432,
    });

    const result = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema='public';
    `);

    await pool.end();

    return NextResponse.json({ tables: result.rows });
  } catch (err: any) {
    console.error('Error fetching tables:', err);
    return NextResponse.json({ error: 'Failed to fetch tables' }, { status: 500 });
  }
}
