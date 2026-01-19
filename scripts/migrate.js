// Simple JavaScript migration runner
import { readdir, readFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';

const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to migrations directory
const MIGRATIONS_DIR = join(__dirname, '../src/lib/db/migrations');

// Database configuration
const pool = new Pool({
	host: process.env.PGHOST || 'localhost',
	port: parseInt(process.env.PGPORT || '5433'),
	database: process.env.PGDATABASE || 'dappwatch',
	user: process.env.PGUSER || 'dappwatch',
	password: process.env.PGPASSWORD || 'dappwatch'
});

async function ensureMigrationsTable() {
	await pool.query(`
		CREATE TABLE IF NOT EXISTS migrations (
			id SERIAL PRIMARY KEY,
			filename VARCHAR(255) UNIQUE NOT NULL,
			executed_at TIMESTAMPTZ DEFAULT NOW()
		)
	`);
}

async function getExecutedMigrations() {
	const result = await pool.query('SELECT filename FROM migrations ORDER BY id');
	return result.rows.map((row) => row.filename);
}

async function loadMigrationFiles() {
	const files = await readdir(MIGRATIONS_DIR);
	const sqlFiles = files.filter((f) => f.endsWith('.sql')).sort();

	const migrations = [];
	for (const filename of sqlFiles) {
		const filepath = join(MIGRATIONS_DIR, filename);
		const sql = await readFile(filepath, 'utf-8');
		migrations.push({ filename, sql });
	}

	return migrations;
}

async function executeMigration(migration) {
	console.log(`Executing migration: ${migration.filename}`);

	const client = await pool.connect();
	try {
		await client.query('BEGIN');
		await client.query(migration.sql);
		await client.query('INSERT INTO migrations (filename) VALUES ($1)', [migration.filename]);
		await client.query('COMMIT');
		console.log(`✓ Migration ${migration.filename} completed successfully`);
	} catch (error) {
		await client.query('ROLLBACK');
		console.error(`✗ Migration ${migration.filename} failed:`, error);
		throw error;
	} finally {
		client.release();
	}
}

async function runMigrations() {
	console.log('Starting database migrations...\n');

	try {
		await ensureMigrationsTable();

		const executedMigrations = await getExecutedMigrations();
		console.log(`Executed migrations: ${executedMigrations.length}`);

		const allMigrations = await loadMigrationFiles();
		console.log(`Total migration files: ${allMigrations.length}\n`);

		const pendingMigrations = allMigrations.filter(
			(m) => !executedMigrations.includes(m.filename)
		);

		if (pendingMigrations.length === 0) {
			console.log('✓ No pending migrations. Database is up to date.\n');
			await pool.end();
			return;
		}

		console.log(`Pending migrations: ${pendingMigrations.length}\n`);

		for (const migration of pendingMigrations) {
			await executeMigration(migration);
		}

		console.log('\n✓ All migrations completed successfully!');
		await pool.end();
	} catch (error) {
		console.error('\n✗ Migration failed:', error);
		await pool.end();
		process.exit(1);
	}
}

runMigrations();
