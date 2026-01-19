-- DappWatch Database Migration
-- Migration 002: Insert Categories
-- Creates the 5 main dApp categories

INSERT INTO categories (slug, name, description) VALUES
('defi', 'DeFi', 'Decentralized finance protocols and applications for lending, trading, and yield generation'),
('gaming', 'Gaming', 'Blockchain games, metaverse applications, and virtual worlds with onchain game mechanics'),
('nft', 'NFT', 'NFT marketplaces, platforms, and applications for digital collectibles'),
('dao', 'DAO & Governance', 'Decentralized autonomous organizations and governance platforms'),
('infrastructure', 'Infrastructure', 'Core blockchain infrastructure including naming services, identity, and developer tools')
ON CONFLICT (slug) DO NOTHING;
