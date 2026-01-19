// Database connection layer for DappWatch
// Provides PostgreSQL connection pool and query interface

import pg from 'pg';

const { Pool } = pg;

// Database configuration from environment variables with fallbacks
const dbConfig = {
	host: process.env.PGHOST || 'localhost',
	port: parseInt(process.env.PGPORT || '5433'),
	database: process.env.PGDATABASE || 'dappwatch',
	user: process.env.PGUSER || 'dappwatch',
	password: process.env.PGPASSWORD || 'dappwatch',
	max: 20, // Maximum number of clients in the pool
	idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
	connectionTimeoutMillis: 2000 // Timeout if connection takes longer than 2 seconds
};

// Create connection pool (singleton)
let pool: pg.Pool | null = null;

/**
 * Get or create the database connection pool
 */
export function getPool(): pg.Pool {
	if (!pool) {
		pool = new Pool(dbConfig);

		// Handle pool errors
		pool.on('error', (err) => {
			console.error('Unexpected database pool error:', err);
		});

		// Log successful connection in development
		if (process.env.NODE_ENV === 'development') {
			console.log(
				`Database pool created: ${dbConfig.user}@${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`
			);
		}
	}

	return pool;
}

/**
 * Execute a query with automatic error handling
 */
export async function query<T extends pg.QueryResultRow = any>(
	text: string,
	params?: any[]
): Promise<pg.QueryResult<T>> {
	const pool = getPool();
	const start = Date.now();

	try {
		const result = await pool.query<T>(text, params);
		const duration = Date.now() - start;

		// Log slow queries in development (> 100ms)
		if (process.env.NODE_ENV === 'development' && duration > 100) {
			console.warn(`Slow query (${duration}ms):`, text.substring(0, 100));
		}

		return result;
	} catch (error) {
		console.error('Database query error:', error);
		console.error('Query:', text);
		console.error('Params:', params);
		throw error;
	}
}

/**
 * Execute a query and return only the rows
 */
export async function queryRows<T extends pg.QueryResultRow = any>(text: string, params?: any[]): Promise<T[]> {
	const result = await query<T>(text, params);
	return result.rows;
}

/**
 * Execute a query and return only the first row (or null if no results)
 */
export async function queryOne<T extends pg.QueryResultRow = any>(text: string, params?: any[]): Promise<T | null> {
	const result = await query<T>(text, params);
	return result.rows[0] || null;
}

/**
 * Execute multiple queries in a transaction
 */
export async function transaction<T>(
	callback: (client: pg.PoolClient) => Promise<T>
): Promise<T> {
	const pool = getPool();
	const client = await pool.connect();

	try {
		await client.query('BEGIN');
		const result = await callback(client);
		await client.query('COMMIT');
		return result;
	} catch (error) {
		await client.query('ROLLBACK');
		throw error;
	} finally {
		client.release();
	}
}

/**
 * Close the database connection pool (useful for graceful shutdown)
 */
export async function closePool(): Promise<void> {
	if (pool) {
		await pool.end();
		pool = null;
		console.log('Database pool closed');
	}
}

/**
 * Test database connection
 */
export async function testConnection(): Promise<boolean> {
	try {
		const result = await query('SELECT NOW() as current_time');
		console.log('Database connection successful:', result.rows[0].current_time);
		return true;
	} catch (error) {
		console.error('Database connection failed:', error);
		return false;
	}
}

// Export types for convenience
export type { QueryResult, PoolClient } from 'pg';
