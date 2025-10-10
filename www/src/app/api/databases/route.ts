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
