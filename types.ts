
export enum BeaconStatus {
  Healthy = 'Healthy',
  Warning = 'Warning',
  Critical = 'Critical'
}

export enum HealthStatus {
  HEALTHY = 'Healthy',
  WARNING = 'Warning',
  CRITICAL = 'Critical'
}

export enum EntityType {
  BEACON = 'Beacon',
  PRODUCT = 'Product',
  SERVICE = 'Service',
  RWA = 'RWA',
  NFT = 'NFT',
  REVENUE_GENERATOR = 'Revenue Generator'
}

export enum AutonomyLevel {
  Manual = 'Manual',
  Assisted = 'Assisted',
  Autonomous = 'Autonomous'
}

export enum AlertSeverity {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Critical = 'Critical'
}

export interface LocationProfile {
  type: 'Virtual' | 'Physical' | 'Hybrid';
  country?: string;
  region?: string; // State/Province
  city?: string;
  address?: string;
}

export interface CommercialProfile {
  writeUp: string;
  productCategories: string[];
}

export interface Hive {
  id: string;
  name: string;
  code: string;
  status: BeaconStatus;
  description?: string;
  mode?: 'Internal' | 'External' | 'Agent' | 'Multi';
  location?: LocationProfile;
  commercial?: CommercialProfile;
  // Hive Manager extensions
  email?: string;
  systemPrompt?: string;
  workflowSlidesUrl?: string;
  domainTag?: string;
  groupRef?: string;
}

export interface Beacon {
  id: string;
  hiveId: string; // Foreign key to Hive
  name: string;
  code: string;
  status: BeaconStatus;
  description?: string;
  mode?: 'Internal' | 'External' | 'Agent' | 'Multi';
  location?: LocationProfile;
  inboxConfig?: {
    email: string;
    routingRules: string[];
  };
  // Extended fields for Health Center
  lastHeartbeat?: string;
  version?: string;
}

/**
 * Fix: Added SubBeacon interface required by SubBeacons.tsx and SubBeaconDetail.tsx
 */
export interface SubBeacon {
  id: string;
  name: string;
  status: BeaconStatus;
  performance: number;
  activeWorkflows: number;
  logs?: SystemLog[];
}

// Asset Manager Interfaces
export interface FinancialProfile {
  isRevenueGenerator: boolean;
  routesThroughCompany: boolean;
}

export interface NftMetadata {
  tokenId: string;
  contractAddress: string;
  chain: string;
  standard: string;
  status: string;
}

export interface AssetMetadata {
  isRWA?: boolean;
  isNFT?: boolean;
  nftData?: NftMetadata;
  value?: string;
  owner?: string;
}

export interface Entity {
  id: string;
  uen: string; // Unique Entity Number
  name: string;
  type: string | EntityType;
  category: string;
  description?: string;
  health: HealthStatus | BeaconStatus | string;
  version?: string;
  lastHeartbeat?: string;
  source?: string;
  financial?: FinancialProfile;
  assetMetadata?: AssetMetadata;
  groupRef?: string; // Hive ID
  hiveId?: string; // Compatibility
  logoUrl?: string;
  // Beacon specific
  code?: string;
  status?: BeaconStatus | string;
  mode?: string;
  location?: LocationProfile;
}

// Global context definition for the UI
export interface GlobalContext {
  id: 'global';
  type: 'Global';
  name: string;
  status: BeaconStatus;
  description: string;
}

export interface ExecutiveContext {
  id: 'executive';
  type: 'Executive';
  name: string;
  status: BeaconStatus;
  description: string;
}

// Unified type for the currently selected context in the App
export type SelectionContext = 
  | GlobalContext
  | ExecutiveContext
  | (Hive & { type: 'Hive' })
  | (Beacon & { type: 'Beacon' });

export interface KPI {
  id: string;
  name: string;
  value: string | number;
  trend: 'up' | 'down' | 'neutral';
  change: string;
}

export interface KpiDefinition {
  id: string;
  label: string;
  value: string | number;
  context: 'HEALTH' | 'FINANCE' | 'OPS';
  color?: 'blue' | 'green' | 'red' | 'yellow';
}

export interface Alert {
  id: string;
  title: string;
  severity: AlertSeverity;
  timestamp: string;
  category: string;
  status: 'Open' | 'Resolved' | 'Acknowledged';
}

export interface WorkflowStep {
  id: string;
  name: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Failed';
  logs?: string[];
}

export interface Workflow {
  id: string;
  name: string;
  progress: number;
  status: 'Running' | 'Paused' | 'Failed' | 'Completed';
  steps?: WorkflowStep[];
  /**
   * Fix: Added subBeacon property used in Workflows.tsx
   */
  subBeacon?: string;
}

export interface SystemLog {
    id: string;
    timestamp: string;
    level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
    message: string;
    type?: string;
    source?: string;
}

export interface AgentTask {
    id: string;
    name: string;
    status: 'Pending' | 'In Progress' | 'Completed' | 'Failed';
    priority: 'Low' | 'Medium' | 'High';
    eta?: string;
}

export interface Agent {
  id: string;
  beaconId: string; // Links to Beacon.id or 'global'
  name: string;
  role: string;
  status: 'Idle' | 'Busy' | 'Error';
  successRate: number;
  type?: 'Universal' | 'Specialized';
  tasks?: AgentTask[];
  logs?: SystemLog[];
  location?: LocationProfile;
}

export enum BeaconMode {
  Internal = 'Internal',
  External = 'External',
  Agent = 'Agent',
  Multi = 'Multi'
}

export interface Email {
  id: string;
  from: string;
  to: string; // Beacon ID or Agent ID
  subject: string;
  body: string;
  timestamp: string;
  severity: 'INFO' | 'WARN' | 'CRITICAL';
  status: 'Unread' | 'Read' | 'Actioned';
  tags: string[];
}

// Node types for Organizational Map
export interface OrgNode {
  id: string;
  type: 'Hive' | 'Beacon' | 'Agent' | 'Human' | 'ExternalApp';
  label: string;
  parentId?: string; // For hierarchy
  details?: string;
  status?: string;
}

export interface OrgConnection {
  id: string;
  from: string;
  to: string;
  type: 'Reporting' | 'DataFlow' | 'Control';
}

// --- Dynamic Documentation Types ---
export interface DocSection {
  id: string;
  title: string;
  status: 'Up-to-date' | 'Needs Review' | 'Out-of-sync' | 'Draft';
  content?: string;
  parentId?: string;
  lastSynced?: string;
  children?: DocSection[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: 'Concept' | 'Role' | 'Beacon' | 'Data' | 'Workflow' | 'Legal' | 'Other';
  lastUpdated: string;
}

export interface DocChangeLog {
  id: string;
  timestamp: string;
  actor: 'User' | 'AI';
  summary: string;
  type: 'Sync' | 'Edit' | 'AI Suggestion' | 'Export';
}

// --- Groups & Commercial Types ---
export interface Product {
  id: string;
  name: string;
  category: string;
  hiveId: string;
  status: 'Active' | 'In Development' | 'Retired';
  connectedBeacons: string[];
}

export interface Project {
  id: string;
  name: string;
  type: string;
  hiveId: string;
  status: 'Planned' | 'Active' | 'Paused' | 'Completed';
  timeline: string;
  risk: 'Low' | 'Medium' | 'High';
}

export interface Service {
  id: string;
  name: string;
  category: string;
  providerHiveId: string;
  status: 'Active' | 'Deprecated';
}

export interface Dependency {
  id: string;
  type: 'Product' | 'Service' | 'Data';
  entityName: string;
  direction: 'Incoming' | 'Outgoing';
  risk: 'Low' | 'Medium' | 'High';
}

// --- URL Manager Types ---
export interface DomainDetails {
  registrar: string;
  expiryDate: string;
  daysRemaining: number;
  autoRenew: boolean;
  status: string;
  nameservers: string[];
  lastSync: string;
}

export interface UrlScores {
  performance: number;
  accessibility: number;
  seo: number;
  security: number;
}

export interface ManagedURL {
  id: string;
  uen: string; // Unique Entity Number
  title: string;
  url: string;
  category: 'Public' | 'Admin' | 'Documentation' | 'Social' | 'Tool' | 'Infrastructure' | 'Other';
  status: 'Active' | 'Broken' | 'Redirect' | 'Draft';
  description?: string;
  linkedGroupId?: string; // Linked Hive
  linkedEntityId?: string; // Linked Beacon
  clicks: number;
  lastChecked: string;
  domainDetails?: DomainDetails;
  scores?: UrlScores;
}

// --- Miruku Project Management Types ---
export type ProjectStatus = 'Active' | 'Blocked' | 'Completed' | 'Planning' | 'At Risk';
export type TaskStatus = 'Pending' | 'In Progress' | 'Review' | 'Done' | 'Blocked';

export interface MirukuTask {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  owner: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  dependencies?: string[]; // IDs of tasks blocking this one
}

export interface MirukuProject {
  id: string;
  uen: string;
  name: string;
  hiveId: string; // or groupId
  owner: string;
  status: ProjectStatus;
  health: 'Healthy' | 'Warning' | 'Critical';
  startDate: string;
  dueDate: string;
  progress: number;
  blockersCount: number;
  kpiTags: string[];
  tasks?: MirukuTask[];
  nextAction?: string;
}

// --- Members & Access Types ---
export interface Member {
  id: string;
  uen: string;
  name: string;
  email: string;
  role: string;
  accessLevel: 'Viewer' | 'Editor' | 'Admin';
  department: string;
  status: 'Active' | 'Offline' | 'Away';
  lastActive: string;
  connectedBeacons: string[]; // IDs
  bio?: string;
  avatarUrl?: string;
}

export interface CredentialLogin {
    id: string;
    label: string;
    username: string;
    accessList: string[]; // Member IDs
}

export interface Credential {
    id: string;
    serviceName: string;
    category: string;
    logins: CredentialLogin[];
}
