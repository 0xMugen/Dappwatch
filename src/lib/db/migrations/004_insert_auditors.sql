-- DappWatch Database Migration
-- Migration 004: Insert Auditors
-- Creates records for major security audit firms

INSERT INTO auditors (name, website_url, reputation_score) VALUES
('Trail of Bits', 'https://www.trailofbits.com/', 5),
('OpenZeppelin', 'https://www.openzeppelin.com/', 5),
('CertiK', 'https://www.certik.com/', 4),
('ConsenSys Diligence', 'https://consensys.io/diligence/', 5),
('Quantstamp', 'https://quantstamp.com/', 4),
('ChainSecurity', 'https://chainsecurity.com/', 5),
('Sigma Prime', 'https://sigmaprime.io/', 5),
('Runtime Verification', 'https://runtimeverification.com/', 4),
('Dedaub', 'https://dedaub.com/', 4),
('PeckShield', 'https://peckshield.com/', 4),
('SlowMist', 'https://www.slowmist.com/', 4),
('Halborn', 'https://halborn.com/', 4),
('Zellic', 'https://www.zellic.io/', 4),
('Code4rena', 'https://code4rena.com/', 3),
('Sherlock', 'https://www.sherlock.xyz/', 3),
('Spearbit', 'https://spearbit.com/', 5),
('Hacken', 'https://hacken.io/', 3),
('Ackee Blockchain', 'https://ackeeblockchain.com/', 4)
ON CONFLICT (name) DO NOTHING;
