
import React, { createContext, useContext, useState } from 'react';
import { ManagedURL, Hive, Beacon, KpiDefinition, Entity, EntityType, HealthStatus, MirukuProject, MirukuTask, Member, Credential, Agent } from './types';

interface DataContextType {
  managedUrls: ManagedURL[];
  addUrl: (url: ManagedURL) => void;
  updateUrl: (url: ManagedURL) => void;
  deleteUrl: (id: string) => void;
  
  groups: Hive[];
  hives: Hive[]; // Alias for groups to support HiveManager
  beacons: Beacon[];
  agents: Agent[];
  
  entities: Entity[];
  addEntity: (entity: Entity) => void;
  
  // Hive & Beacon CRUD (Provided by App via props)
  addHive: (hive: Hive) => void;
  updateHive: (hive: Hive) => void;
  deleteHive: (id: string) => void;
  addLog: (id: string, log: any) => void; // Generic log handler

  kpiDefinitions: KpiDefinition[];
  generateUEN: (prefix: string) => string;
  // Miruku
  mirukuProjects: MirukuProject[];
  addProject: (proj: MirukuProject) => void;
  updateProject: (proj: MirukuProject) => void;

  // Members & Credentials
  members: Member[];
  addMember: (member: Member) => void;
  updateMember: (member: Member) => void;
  deleteMember: (id: string) => void;
  credentials: Credential[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

interface DataProviderProps {
    children: React.ReactNode;
    hives: Hive[];
    beacons: Beacon[];
    agents?: Agent[];
    onAddHive?: (hive: Hive) => void;
    onUpdateHive?: (hive: Hive) => void;
    onDeleteHive?: (id: string) => void;
}

export const DataProvider: React.FC<DataProviderProps> = ({ 
    children, 
    hives = [], 
    beacons = [],
    agents = [],
    onAddHive,
    onUpdateHive,
    onDeleteHive
}) => {
  const [managedUrls, setManagedUrls] = useState<ManagedURL[]>([
      {
          id: 'u-1',
          uen: 'URL-001',
          title: 'Public Portal',
          url: 'https://icce.io',
          category: 'Public',
          status: 'Active',
          description: 'Main public facing landing page.',
          clicks: 1240,
          lastChecked: '2 mins ago',
          domainDetails: {
              registrar: 'Namecheap',
              expiryDate: '2026-10-15',
              daysRemaining: 365,
              autoRenew: true,
              status: 'Active',
              nameservers: ['ns1.icce.io'],
              lastSync: 'Today'
          },
          scores: { performance: 98, accessibility: 100, seo: 92, security: 100 }
      },
      {
          id: 'u-2',
          uen: 'URL-002',
          title: 'Beacon Hub',
          url: 'https://hub.icce.io',
          category: 'Admin',
          status: 'Active',
          description: 'Internal operating system dashboard.',
          clicks: 850,
          lastChecked: 'Just now',
          domainDetails: {
              registrar: 'Namecheap',
              expiryDate: '2025-11-20',
              daysRemaining: 25,
              autoRenew: false,
              status: 'Active',
              nameservers: ['ns1.icce.io'],
              lastSync: 'Today'
          },
          scores: { performance: 95, accessibility: 88, seo: 60, security: 99 }
      }
  ]);

  const [assets, setAssets] = useState<Entity[]>([
      {
          id: 'asset-1',
          uen: 'ENT-001',
          name: 'Hexcrete Prime',
          type: EntityType.PRODUCT,
          category: 'Construction Material',
          description: 'High-grade sustainable concrete blocks.',
          health: HealthStatus.HEALTHY,
          version: 'v2.0',
          lastHeartbeat: 'Active',
          financial: { isRevenueGenerator: true, routesThroughCompany: true },
          assetMetadata: { isRWA: true, value: '$450/unit' }
      }
  ]);

  const [mirukuProjects, setMirukuProjects] = useState<MirukuProject[]>([
      {
          id: 'mp-1',
          uen: 'PRJ-ALPHA-01',
          name: 'VR Training Module V2',
          hiveId: 'h-alp',
          owner: 'Dev Lead',
          status: 'Active',
          health: 'Healthy',
          startDate: '2025-10-01',
          dueDate: '2025-12-15',
          progress: 35,
          blockersCount: 0,
          kpiTags: ['User Retention', 'Innovation'],
          nextAction: 'Finalize Unity Assets',
          tasks: [
              { id: 't-1', projectId: 'mp-1', title: 'Asset Compilation', status: 'In Progress', owner: 'Dev 1', dueDate: '2025-10-28', priority: 'High' },
              { id: 't-2', projectId: 'mp-1', title: 'Physics Engine Tweak', status: 'Pending', owner: 'Dev 2', dueDate: '2025-11-05', priority: 'Medium' }
          ]
      },
      {
          id: 'mp-2',
          uen: 'PRJ-PHX-04',
          name: 'Lagos Site Prep',
          hiveId: 'h-phx',
          owner: 'Site Manager',
          status: 'Blocked',
          health: 'Critical',
          startDate: '2025-09-15',
          dueDate: '2025-11-30',
          progress: 15,
          blockersCount: 2,
          kpiTags: ['Infrastructure', 'Delivery'],
          nextAction: 'Resolve Permit Delay',
          tasks: [
              { id: 't-3', projectId: 'mp-2', title: 'Permit Approval', status: 'Blocked', owner: 'Legal', dueDate: '2025-10-10', priority: 'Critical' }
          ]
      },
      {
          id: 'mp-3',
          uen: 'PRJ-INC-09',
          name: 'Founder Cohort Q4',
          hiveId: 'h-inc',
          owner: 'Program Director',
          status: 'Planning',
          health: 'Healthy',
          startDate: '2025-11-01',
          dueDate: '2026-02-01',
          progress: 0,
          blockersCount: 0,
          kpiTags: ['Growth', 'Community'],
          nextAction: 'Approve Curriculum',
          tasks: []
      }
  ]);

  const [members, setMembers] = useState<Member[]>([
      { id: 'm-1', uen: 'USR-001', name: 'System Admin', email: 'admin@icce.io', role: 'Administrator', accessLevel: 'Admin', department: 'Governance', status: 'Active', lastActive: 'Now', connectedBeacons: ['nexus'], bio: 'Root administrator account.' },
      { id: 'm-2', uen: 'USR-002', name: 'Ops Manager', email: 'ops@icce.io', role: 'Manager', accessLevel: 'Editor', department: 'Operations', status: 'Active', lastActive: '10m ago', connectedBeacons: ['ops', 'omega'], bio: 'Oversees daily operations.' },
      { id: 'm-3', uen: 'USR-003', name: 'Bot-Alpha', email: 'bot.alpha@icce.io', role: 'Automated Agent', accessLevel: 'Viewer', department: 'Automation', status: 'Active', lastActive: 'Continuous', connectedBeacons: ['alpha'], bio: 'Automated trading bot.' },
  ]);

  const [credentials, setCredentials] = useState<Credential[]>([
      { id: 'c-1', serviceName: 'GitHub Enterprise', category: 'DevOps', logins: [{ id: 'l-1', label: 'Org Admin', username: 'icce-admin', accessList: ['m-1'] }] },
      { id: 'c-2', serviceName: 'AWS', category: 'Infrastructure', logins: [{ id: 'l-2', label: 'Read Only', username: 'viewer', accessList: ['m-1', 'm-2'] }] }
  ]);

  const kpiDefinitions: KpiDefinition[] = [
      { id: 'uptime', label: 'System Uptime', value: '99.98%', context: 'HEALTH', color: 'green' },
      { id: 'warnings', label: 'Active Warnings', value: '3', context: 'HEALTH', color: 'yellow' },
      { id: 'errors', label: 'Critical Errors', value: '1', context: 'HEALTH', color: 'red' },
      { id: 'entities', label: 'Total Entities', value: (beacons.length + assets.length).toString(), context: 'HEALTH', color: 'blue' }
  ];

  const addUrl = (url: ManagedURL) => setManagedUrls(prev => [...prev, url]);
  const updateUrl = (url: ManagedURL) => setManagedUrls(prev => prev.map(u => u.id === url.id ? url : u));
  const deleteUrl = (id: string) => setManagedUrls(prev => prev.filter(u => u.id !== id));
  
  const addEntity = (entity: Entity) => setAssets(prev => [...prev, entity]);

  const addProject = (proj: MirukuProject) => setMirukuProjects(prev => [...prev, proj]);
  const updateProject = (proj: MirukuProject) => setMirukuProjects(prev => prev.map(p => p.id === proj.id ? proj : p));

  const addMember = (member: Member) => setMembers(prev => [...prev, member]);
  const updateMember = (member: Member) => setMembers(prev => prev.map(m => m.id === member.id ? member : m));
  const deleteMember = (id: string) => setMembers(prev => prev.filter(m => m.id !== id));

  const generateUEN = (prefix: string) => `${prefix}-${Date.now().toString().slice(-6)}`;

  // Default handlers if not provided (prevents crashes, though they shouldn't occur with correct wiring)
  const addHive = onAddHive || ((h: Hive) => console.warn('addHive not implemented in App'));
  const updateHive = onUpdateHive || ((h: Hive) => console.warn('updateHive not implemented in App'));
  const deleteHive = onDeleteHive || ((id: string) => console.warn('deleteHive not implemented in App'));
  const addLog = (id: string, log: any) => console.log('System Log:', id, log);

  // Combine Beacons and Assets into a single Entities list
  const beaconEntities: Entity[] = (beacons || []).map(b => ({
      id: b.id,
      uen: `BCN-${b.code}`,
      name: b.name,
      type: EntityType.BEACON,
      category: 'System Unit',
      description: b.description,
      health: b.status === 'Healthy' ? HealthStatus.HEALTHY : b.status === 'Warning' ? HealthStatus.WARNING : HealthStatus.CRITICAL,
      status: b.status,
      version: b.version || 'v1.0',
      lastHeartbeat: b.lastHeartbeat || '2ms ago',
      hiveId: b.hiveId,
      code: b.code,
      mode: b.mode,
      groupRef: b.hiveId
  }));

  const entities = [...beaconEntities, ...assets];
  const groups = hives || [];

  return (
    <DataContext.Provider value={{ 
        managedUrls, addUrl, updateUrl, deleteUrl, 
        groups, hives: groups, beacons, agents,
        entities, addEntity, 
        addHive, updateHive, deleteHive, addLog, 
        kpiDefinitions, generateUEN, 
        mirukuProjects, addProject, updateProject,
        members, addMember, updateMember, deleteMember, credentials
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
