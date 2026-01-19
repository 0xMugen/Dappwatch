-- DappWatch Database Schema
-- Migration 001: Initial Schema
-- Creates all core tables for tracking dApp decentralization

-- Enable timestamp with timezone support
SET timezone = 'UTC';

-- Categories table: DeFi, Gaming, NFT, DAO, Infrastructure
CREATE TABLE IF NOT EXISTS categories (
	id SERIAL PRIMARY KEY,
	slug VARCHAR(50) UNIQUE NOT NULL,
	name VARCHAR(100) NOT NULL,
	description TEXT,
	created_at TIMESTAMPTZ DEFAULT NOW(),
	updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Main dApps registry
CREATE TABLE IF NOT EXISTS dapps (
	id SERIAL PRIMARY KEY,
	slug VARCHAR(100) UNIQUE NOT NULL,
	name VARCHAR(200) NOT NULL,
	description TEXT NOT NULL,
	category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,

	-- Stage assignment (0 = fully offchain, 1 = onchain with dependencies, 2 = fully decentralized)
	stage INTEGER NOT NULL CHECK (stage IN (0, 1, 2)),
	stage_summary TEXT, -- Brief explanation of stage assignment

	-- Links and metadata
	website_url TEXT,
	documentation_url TEXT,
	github_url TEXT,
	twitter_url TEXT,
	logo_url TEXT, -- Relative path to logo in /static/logos/

	-- Contract addresses (JSONB for multi-chain support)
	-- Example: {"ethereum": ["0x..."], "polygon": ["0x..."]}
	contract_addresses JSONB DEFAULT '{}',

	-- Timestamps
	launch_date DATE,
	created_at TIMESTAMPTZ DEFAULT NOW(),
	updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auditors: Audit firms and organizations
CREATE TABLE IF NOT EXISTS auditors (
	id SERIAL PRIMARY KEY,
	name VARCHAR(200) NOT NULL UNIQUE,
	website_url TEXT,
	reputation_score INTEGER CHECK (reputation_score BETWEEN 1 AND 5),
	created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audits: Records of security audits
CREATE TABLE IF NOT EXISTS audits (
	id SERIAL PRIMARY KEY,
	dapp_id INTEGER NOT NULL REFERENCES dapps(id) ON DELETE CASCADE,
	auditor_id INTEGER NOT NULL REFERENCES auditors(id) ON DELETE CASCADE,
	audit_date DATE NOT NULL,
	report_url TEXT,
	scope TEXT, -- What was audited (e.g., "Core contracts", "Staking module")
	findings_summary TEXT,
	created_at TIMESTAMPTZ DEFAULT NOW(),

	UNIQUE(dapp_id, auditor_id, audit_date)
);

-- Factors: Decentralization factor definitions
CREATE TABLE IF NOT EXISTS factors (
	id SERIAL PRIMARY KEY,
	category VARCHAR(100) NOT NULL, -- 'core', 'governance', 'data', 'operational'
	slug VARCHAR(100) UNIQUE NOT NULL,
	name VARCHAR(200) NOT NULL,
	description TEXT NOT NULL,
	hover_info TEXT NOT NULL, -- Detailed explanation for info hover tooltip
	display_order INTEGER NOT NULL DEFAULT 0,
	created_at TIMESTAMPTZ DEFAULT NOW()
);

-- DApp Factors: Factor assignments for each dApp
CREATE TABLE IF NOT EXISTS dapp_factors (
	id SERIAL PRIMARY KEY,
	dapp_id INTEGER NOT NULL REFERENCES dapps(id) ON DELETE CASCADE,
	factor_id INTEGER NOT NULL REFERENCES factors(id) ON DELETE CASCADE,

	-- Value can be boolean, string, number, or JSON depending on factor type
	value_type VARCHAR(20) NOT NULL CHECK (value_type IN ('boolean', 'string', 'number', 'json')),

	-- Store the actual value (only one should be populated based on value_type)
	value_boolean BOOLEAN,
	value_string TEXT,
	value_number NUMERIC,
	value_json JSONB,

	-- Additional context
	notes TEXT,
	last_verified_at TIMESTAMPTZ,
	created_at TIMESTAMPTZ DEFAULT NOW(),
	updated_at TIMESTAMPTZ DEFAULT NOW(),

	UNIQUE(dapp_id, factor_id)
);

-- Governance Models: How dApps are governed and upgraded
CREATE TABLE IF NOT EXISTS governance_models (
	id SERIAL PRIMARY KEY,
	dapp_id INTEGER NOT NULL REFERENCES dapps(id) ON DELETE CASCADE,
	model_type VARCHAR(50) NOT NULL, -- 'immutable', 'multisig', 'dao', 'admin', 'timelock'
	details TEXT,

	-- Multisig details (if applicable)
	multisig_threshold INTEGER, -- Required signatures (e.g., 3)
	multisig_total INTEGER, -- Total signers (e.g., 5)
	multisig_addresses TEXT[], -- Array of signer addresses

	-- Timelock details (if applicable)
	timelock_duration_hours INTEGER, -- Delay before execution

	created_at TIMESTAMPTZ DEFAULT NOW(),
	updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Data Storage: Where dApp data is stored
CREATE TABLE IF NOT EXISTS data_storage (
	id SERIAL PRIMARY KEY,
	dapp_id INTEGER NOT NULL REFERENCES dapps(id) ON DELETE CASCADE,
	storage_type VARCHAR(50) NOT NULL, -- 'onchain', 'ipfs', 'arweave', 'centralized', 'hybrid'
	details TEXT, -- Additional information about storage implementation
	is_primary BOOLEAN DEFAULT false, -- Is this the primary storage method?
	created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Dependencies: External dependencies that dApps rely on
CREATE TABLE IF NOT EXISTS dependencies (
	id SERIAL PRIMARY KEY,
	dapp_id INTEGER NOT NULL REFERENCES dapps(id) ON DELETE CASCADE,
	dependency_type VARCHAR(50) NOT NULL, -- 'relayer', 'oracle', 'api', 'indexer', 'sequencer'
	name VARCHAR(200) NOT NULL, -- Name of the dependency (e.g., "Chainlink", "The Graph")
	is_centralized BOOLEAN NOT NULL, -- Is this dependency centralized?
	is_open_source BOOLEAN, -- Can users run it themselves?
	description TEXT,
	created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for performance

-- Dapps table indexes
CREATE INDEX idx_dapps_category ON dapps(category_id);
CREATE INDEX idx_dapps_stage ON dapps(stage);
CREATE INDEX idx_dapps_slug ON dapps(slug);

-- Audits indexes
CREATE INDEX idx_audits_dapp ON audits(dapp_id);
CREATE INDEX idx_audits_auditor ON audits(auditor_id);
CREATE INDEX idx_audits_date ON audits(audit_date DESC);

-- Factor indexes
CREATE INDEX idx_dapp_factors_dapp ON dapp_factors(dapp_id);
CREATE INDEX idx_dapp_factors_factor ON dapp_factors(factor_id);
CREATE INDEX idx_factors_category ON factors(category);
CREATE INDEX idx_factors_slug ON factors(slug);

-- Governance indexes
CREATE INDEX idx_governance_dapp ON governance_models(dapp_id);
CREATE INDEX idx_governance_type ON governance_models(model_type);

-- Data storage indexes
CREATE INDEX idx_data_storage_dapp ON data_storage(dapp_id);
CREATE INDEX idx_data_storage_type ON data_storage(storage_type);

-- Dependencies indexes
CREATE INDEX idx_dependencies_dapp ON dependencies(dapp_id);
CREATE INDEX idx_dependencies_type ON dependencies(dependency_type);

-- Create update trigger for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
	NEW.updated_at = NOW();
	RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply update_updated_at trigger to relevant tables
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
	FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_dapps_updated_at BEFORE UPDATE ON dapps
	FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_dapp_factors_updated_at BEFORE UPDATE ON dapp_factors
	FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_governance_models_updated_at BEFORE UPDATE ON governance_models
	FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Add comments to tables for documentation
COMMENT ON TABLE categories IS 'dApp categories (DeFi, Gaming, NFT, DAO, Infrastructure)';
COMMENT ON TABLE dapps IS 'Main registry of dApps with stage assignments and metadata';
COMMENT ON TABLE auditors IS 'Security audit firms and organizations';
COMMENT ON TABLE audits IS 'Records of security audits performed on dApps';
COMMENT ON TABLE factors IS 'Definitions of decentralization factors to track';
COMMENT ON TABLE dapp_factors IS 'Factor values for each dApp';
COMMENT ON TABLE governance_models IS 'Governance and upgrade mechanisms for dApps';
COMMENT ON TABLE data_storage IS 'Data storage methods used by dApps';
COMMENT ON TABLE dependencies IS 'External dependencies that dApps rely on';

-- Migration complete
