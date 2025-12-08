import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT datname
      FROM pg_database
      WHERE datistemplate = false;
    `);

    return NextResponse.json({ databases: result.rows });
  } catch (err: any) {
    console.error('Database error:', err);
    return NextResponse.json({ error: 'Failed to fetch databases' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { dbName } = await req.json();

    if (!dbName || typeof dbName !== 'string') {
      return NextResponse.json({ error: 'Missing or invalid database name' }, { status: 400 });
    }
    
    await pool.query(`CREATE DATABASE "${dbName}"`);

    return NextResponse.json({ message: `Database '${dbName}' created successfully` });
  } catch (err: any) {
    console.error('Error creating database:', err);
    return NextResponse.json({ error: 'Failed to create database' }, { status: 500 });
  }
}
