-- DappWatch Database Migration
-- Migration 003: Insert Factor Definitions
-- Creates all decentralization factors to track

-- Core Factors
INSERT INTO factors (category, slug, name, description, hover_info, display_order) VALUES
('core', 'smart-contracts-onchain', 'Smart Contracts Onchain', 'Whether core logic is implemented in smart contracts', 'Are the primary functions of this dApp implemented in smart contracts deployed onchain? This indicates the core business logic is decentralized and verifiable.', 1),
('core', 'self-sovereign-wallets', 'Self-Sovereign Wallets', 'Users control their own keys and assets', 'Do users maintain full custody of their private keys and assets? Self-sovereign wallets mean users can interact with the protocol without trusting a centralized custodian.', 2),
('core', 'indexer-type', 'Indexer Type', 'Type of indexer used for data queries', 'How does the dApp index and query blockchain data? Options include no indexer (direct RPC), The Graph (decentralized), or custom centralized indexer.', 3),
('core', 'indexer-open-source', 'Indexer Open Source', 'Whether users can run the indexer themselves', 'Can users run their own instance of the indexer? Open source indexers allow full self-hosting and eliminate dependence on centralized infrastructure.', 4),

-- Governance & Upgradability Factors
('governance', 'contract-upgradability', 'Contract Upgradability', 'Can contracts be upgraded and by whom', 'Are the smart contracts immutable or upgradable? If upgradable, understanding who controls upgrades is crucial for assessing decentralization.', 10),
('governance', 'governance-model', 'Governance Model', 'How protocol changes are decided', 'How are decisions made about protocol changes? Options include immutable (no changes), multisig, DAO voting, or centralized admin.', 11),
('governance', 'multisig-threshold', 'Multisig Threshold', 'Required signatures for admin actions', 'For multisig governance, how many signatures are required out of the total? Example: 3-of-5 means 3 out of 5 signers must approve changes.', 12),
('governance', 'timelock-delay', 'Timelock Delay', 'Delay before changes take effect', 'Is there a timelock on governance actions? Timelocks provide users time to exit if they disagree with pending changes, improving security and fairness.', 13),

-- Data Availability Factors
('data', 'frontend-hosting', 'Frontend Hosting', 'Where the user interface is hosted', 'How is the frontend application hosted? IPFS/Arweave are decentralized, while traditional web hosting is centralized and can be taken down.', 20),
('data', 'data-storage', 'Data Storage', 'Where application data is stored', 'Where is user and application data stored? Onchain storage is most decentralized, followed by IPFS/Arweave, then centralized databases.', 21),
('data', 'state-availability', 'State Availability', 'Can users reconstruct state from chain', 'Can users fully reconstruct the application state from onchain data alone? This ensures the dApp can continue functioning even if centralized services go down.', 22),

-- Operational Dependencies Factors
('operational', 'oracle-dependency', 'Oracle Dependency', 'Reliance on price oracles or data feeds', 'Does the dApp rely on oracles for price feeds or external data? Centralized oracles are trust assumptions, while decentralized oracles (like Chainlink) are more robust.', 30),
('operational', 'relayer-dependency', 'Relayer Dependency', 'Need for transaction relayers', 'Does the dApp require relayers to submit transactions? Relayers can be a centralization point if there is no fallback for users to submit transactions directly.', 31),
('operational', 'api-dependency', 'API Dependency', 'Reliance on centralized APIs', 'Does the dApp depend on centralized APIs for functionality? This includes backend servers that provide data or processing not available onchain.', 32),
('operational', 'sequencer-dependency', 'Sequencer Dependency', 'Reliance on centralized sequencers', 'For L2 dApps, does functionality depend on a centralized sequencer? Decentralized or fault-proof sequencers are more resilient.', 33),
('operational', 'off-chain-computation', 'Off-chain Computation', 'Critical logic executed off-chain', 'Is any critical business logic executed off-chain? Off-chain computation can be a trust assumption unless verified onchain via proofs.', 34)
ON CONFLICT (slug) DO NOTHING;
