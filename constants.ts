import { AlertSeverity, BeaconStatus, KPI, Alert, Workflow, Agent, Hive, Beacon, Email, OrgNode, OrgConnection, DocSection, GlossaryTerm, DocChangeLog, Product, Project, Service, Dependency } from './types';

// --- 1. HIVES (ORGANIZATIONAL CLUSTERS) ---
export const INITIAL_HIVES: Hive[] = [
  { 
    id: 'h-gov', name: 'Governance & Support', code: 'H-GOV', status: BeaconStatus.Healthy, 
    description: 'Central Governance, Strategy, and Support Operations.', mode: 'Internal',
    location: { type: 'Virtual', city: 'Cloud HQ' }
  },
  { 
    id: 'h-inc', name: 'Incubator', code: 'H-INC', status: BeaconStatus.Healthy, 
    description: 'Founder development and startup acceleration.',
    mode: 'Internal',
    location: { type: 'Hybrid', country: 'United States', city: 'San Francisco' },
    commercial: {
      writeUp: 'The ICCE Incubator Group develops founders, accelerates startups, manages business creation, and supports project teams through education, mentorship, KPIs, and grant preparation. It is the engine that turns ideas into economically functional circular businesses.',
      productCategories: ['Entrepreneurship Training', 'Founder Development Programs', 'Startup Services', 'Business Templates (Digital)', 'Grant Preparation Services', 'Incubation Plans', 'Team Development & Coaching', 'Pitch Deck Packages']
    }
  },
  { 
    id: 'h-omg', name: 'Omega', code: 'H-OMG', status: BeaconStatus.Healthy,
    description: 'Waste collection, processing, and energy outputs.',
    mode: 'Multi',
    location: { type: 'Physical', country: 'Nigeria', city: 'Lagos', address: 'Eko Atlantic City Phase 2' },
    commercial: {
      writeUp: 'Omega governs waste collection, processing, pyrolysis, recycling, and energy outputs. This group converts trash into value — fuel, carbon credits, products, and environmental impact.',
      productCategories: ['Waste Cleanup Services', 'Pyrolysis Processing', 'Carbon Offset Products', 'Environmental Credits', 'Clean Energy Outputs', 'Community Cleanup Packages', 'Corporate ESG Cleanup Solutions', 'Recycling Programs']
    }
  },
  { 
    id: 'h-alp', name: 'Alpha', code: 'H-ALP', status: BeaconStatus.Healthy,
    description: 'Game, simulation, and experiential learning ecosystem.',
    mode: 'External',
    location: { type: 'Virtual' },
    commercial: {
      writeUp: 'Alpha represents your game, simulation, and experiential learning ecosystem. It includes Unity games, virtual environments, VR/AR systems, and digital experiences designed for learning, entertainment, or business support.',
      productCategories: ['Unity Games', 'VR/AR Experiences', 'Educational Simulations', 'Interactive Scenarios', 'Digital Game Assets', 'Game Reskin Packages', 'Player Passes or Access Tiers']
    }
  },
  { 
    id: 'h-pra', name: 'Prana', code: 'H-PRA', status: BeaconStatus.Healthy,
    description: 'Environmental, Social, and Governance Prime validation.',
    mode: 'Internal',
    location: { type: 'Virtual', country: 'Singapore', city: 'Singapore' },
    commercial: {
      writeUp: 'Prana handles Environmental Prime, Social Prime, and Governance Prime. It issues and validates credits, audits ESG actions, and ensures that environmental and social impact is measured, priced, and transparent.',
      productCategories: ['Environmental Prime Credits', 'Social Prime Credits', 'Governance Prime Credits', 'ESG Audit Services', 'Climate Impact Reports', 'Verification Services', 'ESG Compliant Projects', 'Offset Fulfillment Reports']
    }
  },
  { 
    id: 'h-ave', name: 'Abequa', code: 'H-AVE', status: BeaconStatus.Warning,
    description: 'Real estate, REITs, hospitality, and property investment.',
    mode: 'Internal',
    location: { type: 'Physical', country: 'Nigeria', city: 'Lagos' },
    commercial: {
      writeUp: 'Abequa governs real estate, REITs, hospitality, rentals, and property-based investments. It manages accommodations, rental platforms, and the performance of physical assets.',
      productCategories: ['REIT Investment Units', 'Property Stay Packages', 'Villa & Hotel Listings', 'Realty Services', 'REIT Analysis Reports (digital)', 'Property Management Packages', 'Corporate Retreat Bookings', 'Travel-Stay Bundles']
    }
  },
  { 
    id: 'h-phx', name: 'Phoenix', code: 'H-PHX', status: BeaconStatus.Healthy,
    description: 'Construction, Hexcrete, and infrastructure development.',
    mode: 'Multi',
    location: { type: 'Physical', country: 'Nigeria', city: 'Ibadan' },
    commercial: {
      writeUp: 'Phoenix runs construction, Hexcrete, sustainable materials, housing development, and infrastructure. It builds physical systems for communities, businesses, and circular economy projects.',
      productCategories: ['Hexcrete Blocks', 'Construction Packages', 'Housing Units', 'Engineering Services', 'Material Supply Orders', 'Labor & Build Services', 'Digital Construction Reports', 'Architecture Packages']
    }
  },
  { 
    id: 'h-chk', name: 'Chakra', code: 'H-CHK', status: BeaconStatus.Healthy,
    description: 'Travel, wellness journeys, and tourism experiences.',
    mode: 'Internal',
    location: { type: 'Hybrid', country: 'Indonesia', city: 'Bali' },
    commercial: {
      writeUp: 'Chakra manages travel, wellness journeys, tourism, hospitality services, and spiritual or cultural experience design. It links travel rewards, stays, tours, and personal journeys.',
      productCategories: ['Travel Packages', 'Wellness Journeys', 'Booking Services', 'Tour Experiences', 'Reward-Based Travel Offers', 'Retreat Packages', 'Hotel + Experience Bundles', 'Digital Itinerary Tools']
    }
  },
  { 
    id: 'h-ana', name: 'Anansi', code: 'H-ANA', status: BeaconStatus.Healthy,
    description: 'Creative, cultural, and fashion ecosystem.',
    mode: 'Internal',
    location: { type: 'Physical', country: 'Ghana', city: 'Accra' },
    commercial: {
      writeUp: 'Anansi represents your creative, cultural, and fashion ecosystem. It produces sustainable clothing, designs, cultural assets, and digital creative products.',
      productCategories: ['Clothing Collections', 'Custom Designs', 'Cultural Items', 'NFT Fashion Designs', 'Digital Artwork', 'Sustainable Creative Services', 'Limited Edition Releases', 'Merchandise Packs']
    }
  },
  { 
    id: 'h-hex', name: 'Hextech', code: 'H-HEX', status: BeaconStatus.Healthy,
    description: 'Web apps, hosting systems, and backend architecture.',
    mode: 'Internal',
    location: { type: 'Virtual', country: 'Estonia', city: 'Tallinn' },
    commercial: {
      writeUp: 'Hextech installs, manages, updates, and maintains all web apps, hosting systems, platforms, and backend digital architecture for ICCE.',
      productCategories: ['Web App Installations', 'App Migration Services', 'Customization Packages', 'Domain & Hosting Setup', 'Backend Fix Packages', 'Digital Tools & Utilities', 'Technical Documentation Kits', 'Monitoring & Maintenance Plans']
    }
  },
  { 
    id: 'h-nlc', name: 'New Leaf Capital', code: 'H-NLC', status: BeaconStatus.Healthy,
    description: 'Financial platforms, crypto tools, and token systems.',
    mode: 'Multi',
    location: { type: 'Hybrid', country: 'United Arab Emirates', city: 'Dubai' },
    commercial: {
      writeUp: 'New Leaf Capital operates financial platforms, crypto tools, token systems, banking apps, and investor management systems. It handles fintech infrastructure inside ICCE.',
      productCategories: ['Banking Tools', 'Crypto Trading Tools', 'Token Systems', 'Investment Platforms', 'Wallet Integrations', 'Mining/Staking Offers', 'Digital Financial Reports', 'Investor Kits']
    }
  },
];

// --- 2. BEACONS (OPERATIONAL UNITS) ---
export const INITIAL_BEACONS: Beacon[] = [
  // Governance & Support (h-gov)
  { id: 'nexus', hiveId: 'h-gov', name: 'Nexus', code: 'CEO-01', status: BeaconStatus.Healthy, description: 'CEO: System Intelligence & Executive Oversight.', mode: 'Internal', location: { type: 'Virtual' } },
  { id: 'ops', hiveId: 'h-gov', name: 'Operations', code: 'COO-02', status: BeaconStatus.Warning, description: 'COO: Workflow Management & Resource Coordination.', mode: 'Internal', location: { type: 'Virtual' } },
  { id: 'finance', hiveId: 'h-gov', name: 'Finance', code: 'CFO-03', status: BeaconStatus.Healthy, description: 'CFO: Treasury, Forecasting & Asset Management.', mode: 'Internal', location: { type: 'Virtual' } },
  { id: 'tech', hiveId: 'h-gov', name: 'Technology', code: 'CTO-04', status: BeaconStatus.Healthy, description: 'CTO: Infrastructure, Security & API Control.', mode: 'Internal', location: { type: 'Virtual' } },
  { id: 'influence', hiveId: 'h-gov', name: 'Influence', code: 'CHRO-05', status: BeaconStatus.Healthy, description: 'CHRO: Talent, Culture & Communications.', mode: 'Internal', location: { type: 'Virtual' } },
  { id: 'marketing', hiveId: 'h-gov', name: 'Marketing', code: 'CMO-06', status: BeaconStatus.Healthy, description: 'CMO: Campaigns, Creative & Analytics.', mode: 'Internal', location: { type: 'Virtual' } },
  { id: 'shield', hiveId: 'h-gov', name: 'SHIELD', code: 'SEC-01', status: BeaconStatus.Healthy, description: 'Security, Logistics & Emergency Response.', mode: 'Internal', location: { type: 'Virtual' } },
  { id: 'recruitment', hiveId: 'h-gov', name: 'Recruitment', code: 'HR-02', status: BeaconStatus.Healthy, description: 'Hiring, Screening & Athlete Selection.', mode: 'Internal', location: { type: 'Virtual' } },

  // Incubator (h-inc)
  { id: 'icce', hiveId: 'h-inc', name: 'ICCE Incubator', code: 'INC-01', status: BeaconStatus.Healthy, description: 'Startup Incubation & Founder Development.', mode: 'Internal', location: { type: 'Hybrid', country: 'United States', city: 'San Francisco' } },

  // Omega (h-omg)
  { id: 'omega', hiveId: 'h-omg', name: 'Omega', code: 'IND-01', status: BeaconStatus.Healthy, description: 'Waste to Energy, Pyrolysis & Carbon Credits.', mode: 'Multi', location: { type: 'Physical', country: 'Nigeria', city: 'Lagos' } },

  // Alpha (h-alp)
  { id: 'alpha', hiveId: 'h-alp', name: 'Alpha', code: 'DEV-03', status: BeaconStatus.Critical, description: 'Games, Reskins & Virtual Environments (Formerly Unity).', mode: 'External', location: { type: 'Virtual' } },

  // Prana (h-pra)
  { id: 'prana', hiveId: 'h-pra', name: 'Prana', code: 'IND-04', status: BeaconStatus.Healthy, description: 'ESG, Environmental Prime & Verification.', mode: 'Internal', location: { type: 'Virtual', country: 'Singapore', city: 'Singapore' } },
  { id: 'accountable', hiveId: 'h-pra', name: 'Accountable', code: 'ESG-04', status: BeaconStatus.Healthy, description: 'Transparency, KPIs & Financial Audits.', mode: 'Internal', location: { type: 'Virtual' } },

  // Avequa (h-ave)
  { id: 'avequa', hiveId: 'h-ave', name: 'Abequa', code: 'IND-03', status: BeaconStatus.Warning, description: 'REITs, Hospitality & Property Operations.', mode: 'Internal', location: { type: 'Physical', country: 'Nigeria', city: 'Lagos' } },

  // Phoenix (h-phx)
  { id: 'phoenix', hiveId: 'h-phx', name: 'Phoenix', code: 'IND-02', status: BeaconStatus.Healthy, description: 'Hexcrete Production & Infrastructure.', mode: 'Multi', location: { type: 'Physical', country: 'Nigeria', city: 'Ibadan' } },

  // Chakra (h-chk)
  { id: 'chakra', hiveId: 'h-chk', name: 'Chakra', code: 'WEL-02', status: BeaconStatus.Healthy, description: 'Travel, Wellness & Experiences.', mode: 'Internal', location: { type: 'Hybrid', country: 'Indonesia', city: 'Bali' } },

  // Anansi (h-ana)
  { id: 'anansi', hiveId: 'h-ana', name: 'Anansi', code: 'CUL-01', status: BeaconStatus.Healthy, description: 'Culture, Fashion, Manufacturing & QC.', mode: 'Internal', location: { type: 'Physical', country: 'Ghana', city: 'Accra' } },

  // Hextech (h-hex)
  { id: 'hextech', hiveId: 'h-hex', name: 'Hextech', code: 'WEB-02', status: BeaconStatus.Healthy, description: 'Web Apps, Multisite & Backend Ops.', mode: 'Internal', location: { type: 'Virtual', country: 'Estonia', city: 'Tallinn' } },
  { id: 'akashic', hiveId: 'h-hex', name: 'Akashic Academy', code: 'EDU-03', status: BeaconStatus.Healthy, description: 'Education, LMS & Certification.', mode: 'Internal', location: { type: 'Virtual' } }, 

  // New Leaf Capital (h-nlc)
  { id: 'newleaf', hiveId: 'h-nlc', name: 'New Leaf', code: 'FIN-01', status: BeaconStatus.Healthy, description: 'Banking, Tokenomics & Smart Contracts.', mode: 'Multi', location: { type: 'Hybrid', country: 'United Arab Emirates', city: 'Dubai' } },
  { id: 'rhizo', hiveId: 'h-nlc', name: 'Rhizo', code: 'MKT-05', status: BeaconStatus.Healthy, description: 'Rewards, Redemption & Marketplace.', mode: 'Internal', location: { type: 'Virtual' } },
];

// --- 4. AGENTS ---
export const INITIAL_AGENTS: Agent[] = [
  // Universal Agents (beaconId = 'global')
  { 
      id: 'ua-1', beaconId: 'global', name: 'Reports', role: 'Reporting', status: 'Idle', successRate: 99.9, type: 'Universal',
      tasks: [], 
      logs: [{ id: 'l1', timestamp: '08:00 AM', level: 'INFO', message: 'Daily report generated' }],
      location: { type: 'Virtual' }
  },
  { 
      id: 'ua-2', beaconId: 'global', name: 'Alerts', role: 'Monitoring', status: 'Busy', successRate: 100, type: 'Universal',
      tasks: [{ id: 't1', name: 'Monitor Network', status: 'In Progress', priority: 'High', eta: 'Continuous' }],
      location: { type: 'Virtual' }
  },
  { id: 'ua-3', beaconId: 'global', name: 'Data Sync', role: 'Synchronization', status: 'Idle', successRate: 98.5, type: 'Universal', location: { type: 'Virtual' } },
  
  // Omega Agents
  { id: 'ag-omg-1', beaconId: 'omega', name: 'Route Planner Agent', role: 'Logistics', status: 'Busy', successRate: 92.1, type: 'Specialized', location: { type: 'Physical', country: 'Nigeria', city: 'Lagos' } },
  { id: 'ag-omg-2', beaconId: 'omega', name: 'Offset Calc Agent', role: 'Calculation', status: 'Idle', successRate: 99.9, type: 'Specialized', location: { type: 'Virtual' } },

  // Phoenix Agents
  { id: 'ag-phx-1', beaconId: 'phoenix', name: 'Material Calc Agent', role: 'Calculation', status: 'Idle', successRate: 99.5, type: 'Specialized', location: { type: 'Virtual' } },
  { id: 'ag-phx-2', beaconId: 'phoenix', name: 'Build Timeline Agent', role: 'Scheduling', status: 'Busy', successRate: 94.3, type: 'Specialized', location: { type: 'Physical', country: 'Nigeria', city: 'Ibadan' } },
];

export const MOCK_KPI_DATA: KPI[] = [
  { id: '1', name: 'Operational Uptime', value: '99.98%', trend: 'up', change: '+0.02%' },
  { id: '2', name: 'Throughput', value: '1,240 tx/s', trend: 'up', change: '+12%' },
  { id: '3', name: 'Error Rate', value: '0.04%', trend: 'down', change: '-0.01%' },
  { id: '4', name: 'Resource Usage', value: '64%', trend: 'neutral', change: '0%' },
];

export const MOCK_ALERTS: Alert[] = [
  { id: '1', title: 'High Latency detected in Alpha Hive', severity: AlertSeverity.Critical, timestamp: '10:42 AM', category: 'Technical', status: 'Open' },
  { id: '2', title: 'Workflow approval timeout', severity: AlertSeverity.Medium, timestamp: '09:15 AM', category: 'Operational', status: 'Open' },
  { id: '3', title: 'Data synchronization lag', severity: AlertSeverity.Low, timestamp: '08:30 AM', category: 'Technical', status: 'Acknowledged' },
];

export const MOCK_WORKFLOWS: Workflow[] = [
  { 
    id: '1', name: 'Daily Data Reconciliation', progress: 100, status: 'Completed',
    steps: [
      { id: 's1', name: 'Fetch Data Sources', status: 'Completed', logs: ['Connected to API', 'Retrieved 450 records'] },
      { id: 's2', name: 'Normalize Fields', status: 'Completed', logs: ['Applied Schema V2', '0 Errors found'] },
      { id: 's3', name: 'Commit to Ledger', status: 'Completed', logs: ['Transaction ID: #99281'] }
    ]
  },
  { 
    id: '2', name: 'Anomaly Detection Sweep', progress: 45, status: 'Running',
    steps: [
      { id: 's1', name: 'Scan Network Logs', status: 'Completed', logs: ['Parsed 1.2GB logs'] },
      { id: 's2', name: 'Pattern Matching', status: 'In Progress', logs: ['Matching against Threat DB...'] },
      { id: 's3', name: 'Flag Deviations', status: 'Pending' }
    ]
  },
  { 
    id: '3', name: 'Resource Allocation Optimization', progress: 0, status: 'Failed',
    steps: [
      { id: 's1', name: 'Analyze Load', status: 'Completed', logs: ['Load at 89%'] },
      { id: 's2', name: 'Provision Instances', status: 'Failed', logs: ['Error: Quota Exceeded (AWS-East)'] }
    ]
  },
];

export const MOCK_EMAILS: Email[] = [
  { 
    id: 'e1', from: 'System', to: 'nexus', subject: 'Weekly System Health Report', body: 'All systems operational. 99.9% Uptime confirmed.', timestamp: '10:00 AM', severity: 'INFO', status: 'Unread', tags: ['Report', 'System']
  },
  { 
    id: 'e2', from: 'Omega Beacon', to: 'global', subject: 'Waste Output Threshold Warning', body: 'Pyrolysis unit 4 is nearing capacity.', timestamp: '09:30 AM', severity: 'WARN', status: 'Unread', tags: ['Operational', 'Omega']
  },
  { 
    id: 'e3', from: 'Alpha Beacon', to: 'tech', subject: 'Latency Spike in Game Server', body: 'CRITICAL: User disconnects increasing.', timestamp: '08:15 AM', severity: 'CRITICAL', status: 'Actioned', tags: ['Technical', 'Alpha']
  },
];

export const MOCK_ORG_NODES: OrgNode[] = [
  { id: 'node-global', type: 'Beacon', label: 'Global Command', status: 'Healthy' },
  { id: 'node-nexus', type: 'Beacon', label: 'Nexus Beacon', parentId: 'node-global', status: 'Healthy' },
  { id: 'node-omega', type: 'Beacon', label: 'Omega Beacon', parentId: 'node-global', status: 'Healthy' },
  { id: 'node-human-ceo', type: 'Human', label: 'CEO', parentId: 'node-nexus' },
  { id: 'node-app-slack', type: 'ExternalApp', label: 'Slack', parentId: 'node-nexus' },
];

export const MOCK_ORG_CONNECTIONS: OrgConnection[] = [
  { id: 'conn-1', from: 'node-global', to: 'node-nexus', type: 'Control' },
  { id: 'conn-2', from: 'node-global', to: 'node-omega', type: 'Control' },
];

// --- DYNAMIC DOCUMENTATION MOCK DATA ---
export const INITIAL_DOC_TREE: DocSection[] = [
  { 
    id: 'root', title: 'System Overview', status: 'Up-to-date', lastSynced: '2025-10-25 09:00',
    content: 'Nexus 0 is the Economic Operating System for ICCE. It serves as the centralized governance, registry, and orchestration layer for all ICCE Clusters, Hives, Beacons, Applications, Codebases, Vendors, and Supply Chain entities.',
    children: [
      { id: 'getting-started', title: 'Getting Started', status: 'Up-to-date', content: 'Initial setup and authentication procedures.' },
      { id: 'architecture', title: 'System Architecture', status: 'Needs Review', content: 'High-level topology of Hives, Beacons, and Agents.' }
    ]
  },
  {
    id: 'modules', title: 'Core Modules', status: 'Up-to-date', 
    children: [
      { id: 'kpis', title: 'KPIs & Metrics', status: 'Up-to-date', content: 'Real-time performance tracking configuration.' },
      { id: 'workflows', title: 'Workflow Engine', status: 'Out-of-sync', content: 'Automated trigger-action sequences.' }
    ]
  },
  {
    id: 'api-reference', title: 'API & Integration', status: 'Draft',
    children: [
      { id: 'endpoints', title: 'REST Endpoints', status: 'Draft', content: 'List of available public endpoints.' }
    ]
  }
];

export const INITIAL_GLOSSARY: GlossaryTerm[] = [
  { id: 'g1', term: 'Hive', definition: 'A top-level organizational cluster containing related Beacons.', category: 'Concept', lastUpdated: '2025-10-20' },
  { id: 'g2', term: 'Beacon', definition: 'A primary operational unit responsible for a specific domain.', category: 'Beacon', lastUpdated: '2025-10-20' },
  { id: 'g3', term: 'Agent', definition: 'Autonomous AI worker that executes specific tasks.', category: 'Role', lastUpdated: '2025-10-22' },
  { id: 'g4', term: 'Hexcrete', definition: 'Sustainable concrete product managed by Phoenix Hive.', category: 'Data', lastUpdated: '2025-10-21' }
];

export const INITIAL_DOC_CHANGES: DocChangeLog[] = [
  { id: 'c1', timestamp: '10:00 AM', actor: 'AI', summary: 'Synced "System Overview" with latest config.', type: 'Sync' },
  { id: 'c2', timestamp: '09:45 AM', actor: 'User', summary: 'Edited "Getting Started" guide.', type: 'Edit' },
  { id: 'c3', timestamp: 'Yesterday', actor: 'AI', summary: 'Suggested 3 new glossary terms.', type: 'AI Suggestion' }
];

// --- MOCK PRODUCTS, PROJECTS, SERVICES ---
export const MOCK_PRODUCTS: Product[] = [
  // Phoenix
  { id: 'prod-phx-1', name: 'Hexcrete Block (Standard)', category: 'Construction Material', hiveId: 'h-phx', status: 'Active', connectedBeacons: ['phoenix'] },
  { id: 'prod-phx-2', name: 'Modular Housing Kit', category: 'Construction Package', hiveId: 'h-phx', status: 'In Development', connectedBeacons: ['phoenix', 'avequa'] },
  // Alpha
  { id: 'prod-alp-1', name: 'Unity Educational Sim v2', category: 'Digital Asset', hiveId: 'h-alp', status: 'Active', connectedBeacons: ['alpha', 'akashic'] },
  { id: 'prod-alp-2', name: 'VR Safety Training Module', category: 'Experience', hiveId: 'h-alp', status: 'Active', connectedBeacons: ['alpha', 'shield'] },
  // Omega
  { id: 'prod-omg-1', name: 'Carbon Credit (1 Ton)', category: 'Financial Product', hiveId: 'h-omg', status: 'Active', connectedBeacons: ['omega', 'prana', 'newleaf'] },
  // Incubator
  { id: 'prod-inc-1', name: 'Startup Launchpad Kit', category: 'Service Package', hiveId: 'h-inc', status: 'Active', connectedBeacons: ['icce'] }
];

export const MOCK_PROJECTS: Project[] = [
  { id: 'proj-1', name: 'Lagos Smart District', type: 'Construction', hiveId: 'h-phx', status: 'Active', timeline: '2025-2027', risk: 'Medium' },
  { id: 'proj-2', name: 'Global Token Launch', type: 'Fintech', hiveId: 'h-nlc', status: 'Planned', timeline: 'Q4 2025', risk: 'High' },
  { id: 'proj-3', name: 'Waste-to-Energy Expansion', type: 'Infrastructure', hiveId: 'h-omg', status: 'Active', timeline: '2025-2026', risk: 'Low' }
];

export const MOCK_SERVICES: Service[] = [
  { id: 'svc-1', name: 'Architectural Engineering', category: 'Professional Service', providerHiveId: 'h-phx', status: 'Active' },
  { id: 'svc-2', name: 'ESG Audit & Verification', category: 'Compliance', providerHiveId: 'h-pra', status: 'Active' },
  { id: 'svc-3', name: 'Cloud Hosting (Hextech)', category: 'Infrastructure', providerHiveId: 'h-hex', status: 'Active' }
];

export const MOCK_DEPENDENCIES: Dependency[] = [
  { id: 'dep-1', type: 'Product', entityName: 'Hexcrete Block', direction: 'Incoming', risk: 'Low' },
  { id: 'dep-2', type: 'Data', entityName: 'ESG Score Feed', direction: 'Outgoing', risk: 'Medium' }
];