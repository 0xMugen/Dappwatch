// Database migration runner for DappWatch
// Executes SQL migration files in order

import { readdir, readFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { query, transaction, type PoolClient } from './connection.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to migrations directory
const MIGRATIONS_DIR = join(__dirname, 'migrations');

interface Migration {
	filename: string;
	number: number;
	sql: string;
}

/**
 * Create migrations tracking table if it doesn't exist
 */
async function ensureMigrationsTable(): Promise<void> {
	await query(`
		CREATE TABLE IF NOT EXISTS migrations (
			id SERIAL PRIMARY KEY,
			filename VARCHAR(255) UNIQUE NOT NULL,
			executed_at TIMESTAMPTZ DEFAULT NOW()
		)
	`);
}

/**
 * Get list of already executed migrations
 */
async function getExecutedMigrations(): Promise<string[]> {
	const result = await query<{ filename: string }>('SELECT filename FROM migrations ORDER BY id');
	return result.rows.map((row) => row.filename);
}

/**
 * Load all migration files from the migrations directory
 */
async function loadMigrationFiles(): Promise<Migration[]> {
	try {
		const files = await readdir(MIGRATIONS_DIR);

		// Filter for .sql files and sort numerically
		const sqlFiles = files
			.filter((f) => f.endsWith('.sql'))
			.sort((a, b) => {
				const numA = parseInt(a.split('_')[0]);
				const numB = parseInt(b.split('_')[0]);
				return numA - numB;
			});

		// Load file contents
		const migrations: Migration[] = [];
		for (const filename of sqlFiles) {
			const filepath = join(MIGRATIONS_DIR, filename);
			const sql = await readFile(filepath, 'utf-8');
			const number = parseInt(filename.split('_')[0]);

			migrations.push({ filename, number, sql });
		}

		return migrations;
	} catch (error) {
		console.error('Error loading migration files:', error);
		throw error;
	}
}

/**
 * Execute a single migration
 */
async function executeMigration(migration: Migration, client: PoolClient): Promise<void> {
	console.log(`Executing migration: ${migration.filename}`);

	try {
		// Execute the migration SQL
		await client.query(migration.sql);

		// Record the migration as executed
		await client.query('INSERT INTO migrations (filename) VALUES ($1)', [migration.filename]);

		console.log(`✓ Migration ${migration.filename} completed successfully`);
	} catch (error) {
		console.error(`✗ Migration ${migration.filename} failed:`, error);
		throw error;
	}
}

/**
 * Run all pending migrations
 */
export async function runMigrations(): Promise<void> {
	console.log('Starting database migrations...\n');

	try {
		// Ensure migrations tracking table exists
		await ensureMigrationsTable();

		// Get list of executed migrations
		const executedMigrations = await getExecutedMigrations();
		console.log(`Executed migrations: ${executedMigrations.length}`);

		// Load all migration files
		const allMigrations = await loadMigrationFiles();
		console.log(`Total migration files: ${allMigrations.length}\n`);

		// Filter to only pending migrations
		const pendingMigrations = allMigrations.filter(
			(m) => !executedMigrations.includes(m.filename)
		);

		if (pendingMigrations.length === 0) {
			console.log('✓ No pending migrations. Database is up to date.\n');
			return;
		}

		console.log(`Pending migrations: ${pendingMigrations.length}\n`);

		// Execute each pending migration in a transaction
		for (const migration of pendingMigrations) {
			await transaction(async (client) => {
				await executeMigration(migration, client);
			});
		}

		console.log('\n✓ All migrations completed successfully!');
	} catch (error) {
		console.error('\n✗ Migration failed:', error);
		throw error;
	}
}

/**
 * Get current migration status
 */
export async function getMigrationStatus(): Promise<{
	executed: string[];
	pending: string[];
	total: number;
}> {
	await ensureMigrationsTable();

	const executedMigrations = await getExecutedMigrations();
	const allMigrations = await loadMigrationFiles();
	const pendingMigrations = allMigrations
		.filter((m) => !executedMigrations.includes(m.filename))
		.map((m) => m.filename);

	return {
		executed: executedMigrations,
		pending: pendingMigrations,
		total: allMigrations.length
	};
}

// If run directly (not imported), execute migrations
if (import.meta.url === `file://${process.argv[1]}`) {
	runMigrations()
		.then(() => process.exit(0))
		.catch((error) => {
			console.error(error);
			process.exit(1);
		});
}
