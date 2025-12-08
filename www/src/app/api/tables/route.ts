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

export async function POST(req: Request) {
  try {
    const { dbName, tableName, columns } = await req.json();

    if (!dbName || !tableName || !columns || typeof columns !== 'object') {
      return NextResponse.json({ error: 'Missing dbName, tableName, or columns' }, { status: 400 });
    }

    const pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: dbName,
      port: 5432,
    });

    const columnDefs = Object.entries(columns)
      .map(([name, type]) => `"${name}" ${type}`)
      .join(', ');

    const query = `CREATE TABLE "${tableName}" (${columnDefs});`;

    await pool.query(query);
    await pool.end();

    return NextResponse.json({ message: `Table '${tableName}' created successfully` });
  } catch (err: any) {
    console.error('Error creating table:', err);
    return NextResponse.json({ error: 'Failed to create table' }, { status: 500 });
  }
}