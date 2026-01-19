-- DappWatch Database Migration
-- Migration 005: Insert Sample dApps for Testing
-- Creates a few example dApps to test the system

-- Insert Uniswap v3
INSERT INTO dapps (slug, name, description, category_id, stage, stage_summary, website_url, github_url, contract_addresses, launch_date)
VALUES (
	'uniswap-v3',
	'Uniswap v3',
	'Decentralized exchange protocol with concentrated liquidity and capital efficiency improvements. Leading AMM on Ethereum.',
	(SELECT id FROM categories WHERE slug = 'defi'),
	1,
	'Uniswap v3 is fully onchain with immutable core contracts, but governance can deploy new pool fees and the frontend is centrally hosted.',
	'https://uniswap.org',
	'https://github.com/Uniswap/v3-core',
	'{"ethereum": ["0x1F98431c8aD98523631AE4a59f267346ea31F984"]}',
	'2021-05-05'
);

-- Insert Aave v3
INSERT INTO dapps (slug, name, description, category_id, stage, stage_summary, website_url, github_url, contract_addresses, launch_date)
VALUES (
	'aave-v3',
	'Aave v3',
	'Decentralized lending protocol enabling users to lend and borrow cryptocurrencies with variable and stable interest rates.',
	(SELECT id FROM categories WHERE slug = 'defi'),
	1,
	'Aave v3 has strong onchain components but relies on governance for parameter updates, oracles for price feeds, and centralized frontend.',
	'https://aave.com',
	'https://github.com/aave/aave-v3-core',
	'{"ethereum": ["0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2"]}',
	'2022-03-16'
);

-- Insert ENS
INSERT INTO dapps (slug, name, description, category_id, stage, stage_summary, website_url, github_url, contract_addresses, launch_date)
VALUES (
	'ens',
	'ENS (Ethereum Name Service)',
	'Decentralized naming system built on Ethereum, providing .eth domains and blockchain name resolution.',
	(SELECT id FROM categories WHERE slug = 'infrastructure'),
	2,
	'ENS is fully decentralized with immutable core contracts, DAO governance, and open-source resolvers that users can self-host.',
	'https://ens.domains',
	'https://github.com/ensdomains',
	'{"ethereum": ["0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e"]}',
	'2017-05-04'
);

-- Insert audits for Uniswap v3
INSERT INTO audits (dapp_id, auditor_id, audit_date, report_url, scope)
VALUES
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), (SELECT id FROM auditors WHERE name = 'Trail of Bits'), '2021-03-15', 'https://github.com/Uniswap/v3-core/blob/main/audits/tob/audit.pdf', 'Core contracts and pool logic'),
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), (SELECT id FROM auditors WHERE name = 'ConsenSys Diligence'), '2021-04-01', NULL, 'Core protocol');

-- Insert audits for Aave v3
INSERT INTO audits (dapp_id, auditor_id, audit_date, report_url, scope)
VALUES
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM auditors WHERE name = 'OpenZeppelin'), '2022-01-20', NULL, 'Core lending protocol'),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM auditors WHERE name = 'Trail of Bits'), '2022-02-10', NULL, 'Governance and risk parameters'),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM auditors WHERE name = 'PeckShield'), '2022-02-28', NULL, 'Full protocol review');

-- Insert audits for ENS
INSERT INTO audits (dapp_id, auditor_id, audit_date, report_url, scope)
VALUES
	((SELECT id FROM dapps WHERE slug = 'ens'), (SELECT id FROM auditors WHERE name = 'Trail of Bits'), '2017-03-01', NULL, 'Registry contracts');

-- Insert factors for Uniswap v3
INSERT INTO dapp_factors (dapp_id, factor_id, value_type, value_boolean, value_string, notes)
VALUES
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), (SELECT id FROM factors WHERE slug = 'smart-contracts-onchain'), 'boolean', true, NULL, 'All swap logic is onchain'),
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), (SELECT id FROM factors WHERE slug = 'self-sovereign-wallets'), 'boolean', true, NULL, 'Users maintain full custody'),
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), (SELECT id FROM factors WHERE slug = 'indexer-type'), 'string', NULL, 'The Graph (decentralized)', 'Uses The Graph for historical data'),
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), (SELECT id FROM factors WHERE slug = 'indexer-open-source'), 'boolean', true, NULL, 'Subgraph is open source'),
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), (SELECT id FROM factors WHERE slug = 'contract-upgradability'), 'string', NULL, 'Immutable core contracts', 'Core pools are immutable'),
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), (SELECT id FROM factors WHERE slug = 'frontend-hosting'), 'string', NULL, 'Centralized (app.uniswap.org)', 'IPFS gateway available but not primary');

-- Insert factors for Aave v3
INSERT INTO dapp_factors (dapp_id, factor_id, value_type, value_boolean, value_string, notes)
VALUES
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM factors WHERE slug = 'smart-contracts-onchain'), 'boolean', true, NULL, 'All lending logic onchain'),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM factors WHERE slug = 'self-sovereign-wallets'), 'boolean', true, NULL, 'Non-custodial'),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM factors WHERE slug = 'indexer-type'), 'string', NULL, 'The Graph + Custom', NULL),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM factors WHERE slug = 'oracle-dependency'), 'string', NULL, 'Chainlink oracles', 'Critical dependency for price feeds'),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM factors WHERE slug = 'contract-upgradability'), 'string', NULL, 'Governance controlled', NULL),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), (SELECT id FROM factors WHERE slug = 'frontend-hosting'), 'string', NULL, 'Centralized (app.aave.com)', NULL);

-- Insert factors for ENS
INSERT INTO dapp_factors (dapp_id, factor_id, value_type, value_boolean, value_string, notes)
VALUES
	((SELECT id FROM dapps WHERE slug = 'ens'), (SELECT id FROM factors WHERE slug = 'smart-contracts-onchain'), 'boolean', true, NULL, 'All registry logic onchain'),
	((SELECT id FROM dapps WHERE slug = 'ens'), (SELECT id FROM factors WHERE slug = 'self-sovereign-wallets'), 'boolean', true, NULL, 'Full user control of domains'),
	((SELECT id FROM dapps WHERE slug = 'ens'), (SELECT id FROM factors WHERE slug = 'indexer-type'), 'string', NULL, 'The Graph', NULL),
	((SELECT id FROM dapps WHERE slug = 'ens'), (SELECT id FROM factors WHERE slug = 'indexer-open-source'), 'boolean', true, NULL, 'Open source subgraphs'),
	((SELECT id FROM dapps WHERE slug = 'ens'), (SELECT id FROM factors WHERE slug = 'contract-upgradability'), 'string', NULL, 'Immutable', 'Core registry is immutable'),
	((SELECT id FROM dapps WHERE slug = 'ens'), (SELECT id FROM factors WHERE slug = 'governance-model'), 'string', NULL, 'DAO', 'ENS DAO governs the protocol'),
	((SELECT id FROM dapps WHERE slug = 'ens'), (SELECT id FROM factors WHERE slug = 'frontend-hosting'), 'string', NULL, 'Decentralized options available', 'Can use IPFS or self-host');

-- Insert governance for Aave
INSERT INTO governance_models (dapp_id, model_type, details, timelock_duration_hours)
VALUES
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), 'dao', 'Aave governance with timelock', 24);

-- Insert governance for ENS
INSERT INTO governance_models (dapp_id, model_type, details)
VALUES
	((SELECT id FROM dapps WHERE slug = 'ens'), 'dao', 'ENS DAO with token-weighted voting');

-- Insert dependencies for Aave
INSERT INTO dependencies (dapp_id, dependency_type, name, is_centralized, is_open_source, description)
VALUES
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), 'oracle', 'Chainlink', false, true, 'Decentralized price oracles'),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), 'indexer', 'The Graph + Aave API', false, true, 'Mixed decentralized and centralized indexing');

-- Insert data storage
INSERT INTO data_storage (dapp_id, storage_type, details, is_primary)
VALUES
	((SELECT id FROM dapps WHERE slug = 'uniswap-v3'), 'onchain', 'All swap data onchain', true),
	((SELECT id FROM dapps WHERE slug = 'aave-v3'), 'onchain', 'All lending positions onchain', true),
	((SELECT id FROM dapps WHERE slug = 'ens'), 'onchain', 'All domain registrations onchain', true);
