
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import KPIs from './pages/KPIs';
import Alerts from './pages/Alerts';
import Workflows from './pages/Workflows';
import Agents from './pages/Agents';
import Settings from './pages/Settings';
import Inbox from './pages/Inbox';
import Reports from './pages/Reports';
import Integrations from './pages/Integrations';
import OrgMap from './pages/OrgMap';
import Documentation from './pages/Documentation';
import Groups from './pages/Groups';
import AgentDetail from './pages/AgentDetail';
import Schema from './pages/Schema';
import { UrlManager } from './pages/UrlManager';
import { AssetManager } from './pages/AssetManager';
import { HealthCenter } from './pages/HealthCenter';
import { HiveManager } from './pages/HiveManager';
import { MembersManager } from './pages/MembersManager';
import { MirukuProjects } from './pages/MirukuProjects';
import { MirukuCommand } from './pages/MirukuCommand';
import { MirukuProjectDetail } from './pages/MirukuProjectDetail';
import { ExecutiveDashboard } from './pages/ExecutiveDashboard';
import { ExecutiveReports } from './pages/ExecutiveReports';
import { ExecutiveAlerts } from './pages/ExecutiveAlerts';
import { DataSync } from './pages/DataSync';
import { PasswordManager } from './pages/PasswordManager';
import { EntityLibrary } from './pages/EntityLibrary';
import { MasterOpsConsole } from './pages/MasterOpsConsole';
import { MasterOrgMap } from './pages/MasterOrgMap';
import { MasterIntegrations } from './pages/MasterIntegrations';
import { MasterAssetManager } from './pages/MasterAssetManager';
import { MasterMembersManager } from './pages/MasterMembersManager';
import { MasterBeaconManager } from './pages/MasterBeaconManager';
import { WebMobileAppManager } from './pages/WebMobileAppManager';
import { NexusverseGamesManager } from './pages/NexusverseGamesManager';
import { MarketingConsole } from './pages/MarketingConsole';
import { OpsDocumentation } from './pages/OpsDocumentation';
import { ExternalAppsManager } from './pages/ExternalAppsManager';
import { NexusMap } from './pages/NexusMap';
import AIAssistant from './components/AIAssistant';
import { DataProvider } from './DataContext';
import { Bell, Search, User, Menu, MapPin } from 'lucide-react';
import { INITIAL_HIVES, INITIAL_BEACONS, INITIAL_AGENTS } from './constants';
import { Hive, Beacon, Agent, SelectionContext, BeaconStatus, MirukuProject } from './types';

const App: React.FC = () => {
  // --- Central System State ---
  const [activePage, setActivePage] = useState('overview');
  const [selectedLocation, setSelectedLocation] = useState<string>('ALL');
  
  // Separate states for Hives and Beacons
  const [hives, setHives] = useState<Hive[]>(INITIAL_HIVES || []);
  const [beacons, setBeacons] = useState<Beacon[]>(INITIAL_BEACONS || []);
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS || []);
  
  // Unified Context Selection (Global | Hive | Beacon)
  const [selectedContext, setSelectedContext] = useState<SelectionContext>({
    id: 'global',
    type: 'Global',
    name: 'ICCE Command',
    status: BeaconStatus.Healthy,
    description: 'Central Command for all ICCE Beacons.'
  });

  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<MirukuProject | null>(null);
  
  // AI Assistant State
  const [isAIOpen, setIsAIOpen] = useState(false);

  // Handlers for System Management
  const handleAddHive = (hive: Hive) => setHives([...hives, hive]);
  const handleUpdateHive = (hive: Hive) => setHives(hives.map(h => h.id === hive.id ? hive : h));
  const handleDeleteHive = (id: string) => setHives(hives.filter(h => h.id !== id));

  const handleAddBeacon = (beacon: Beacon) => setBeacons([...beacons, beacon]);
  const handleUpdateBeacon = (beacon: Beacon) => setBeacons(beacons.map(b => b.id === beacon.id ? beacon : b));
  
  const handleAddAgent = (agent: Agent) => setAgents([...agents, agent]);
  const handleDeleteAgent = (id: string) => setAgents(agents.filter(a => a.id !== id));

  const navigateToAgent = (agent: Agent) => {
      setSelectedAgentId(agent.id);
      setActivePage('agent-detail');
  };

  const navigateToProject = (project: MirukuProject) => {
      setSelectedProject(project);
      setActivePage('project-detail');
  };

  const handleSidebarSelectContext = (context: SelectionContext) => {
      setSelectedContext(context);
      setSelectedAgentId(null);
      setSelectedProject(null);
  };

  const renderContent = () => {
    if (selectedContext.type === 'Executive') {
       switch (activePage) {
           case 'overview': return <ExecutiveDashboard />;
           case 'reports': return <ExecutiveReports />;
           case 'alerts': return <ExecutiveAlerts />;
           case 'datasync': return <DataSync />;
       }
    }

    switch (activePage) {
      case 'overview': 
        if (selectedContext.type === 'Hive') {
            return <Groups hive={selectedContext as Hive} />;
        }
        return <Overview 
                  context={selectedContext}
                  allHives={hives}
                  allBeacons={beacons} 
                  agents={agents}
                  onNavigate={setActivePage}
                  onSelectContext={handleSidebarSelectContext}
                  onSelectAgent={navigateToAgent}
               />;
      
      case 'exec-dashboard': return <ExecutiveDashboard />;
      case 'exec-reports': return <ExecutiveReports />;
      case 'exec-alerts': return <ExecutiveAlerts />;
      case 'inbox': return <Inbox />;
      case 'passwords': return <PasswordManager />;
      case 'marketing': return <MarketingConsole />;
      case 'ops-documentation': return <OpsDocumentation />;
      case 'miruku':
        return <MirukuProjects context={selectedContext} onNavigateToDetail={navigateToProject} />;
      case 'project-detail':
        return selectedProject ? <MirukuProjectDetail project={selectedProject} onBack={() => setActivePage('miruku')} /> : <div>Project Not Found</div>;
      case 'workflows': return <Workflows />;
      case 'kpis': return <KPIs />;
      case 'health': return <HealthCenter />;
      case 'alerts': return <Alerts />;
      case 'reports': return <Reports />;
      case 'datasync': return <DataSync />;
      case 'hives': return <HiveManager />;
      case 'beacon': 
        return <Agents 
                  selectedContext={selectedContext}
                  agents={(agents || []).filter(a => 
                    selectedContext.type === 'Global' || selectedContext.type === 'Executive'
                      ? true
                      : selectedContext.type === 'Hive'
                        ? (beacons || []).filter(b => b.hiveId === selectedContext.id).map(b => b.id).includes(a.beaconId) || a.beaconId === 'global'
                        : a.beaconId === selectedContext.id || a.beaconId === 'global'
                  )} 
                  onSelectAgent={navigateToAgent}
               />;
      case 'assets': return <AssetManager />;
      case 'urlmanager': return <UrlManager />;
      case 'orgmap': return <OrgMap />;
      case 'apps-webmobile': return <WebMobileAppManager />;
      case 'apps-nexusverse': return <NexusverseGamesManager />;
      case 'external-apps': return <ExternalAppsManager />;
      case 'integrations-local': return <Integrations />;
      case 'documentation': return <Documentation />;
      case 'members': return <MembersManager />;
      case 'agent-detail':
        const ag = (agents || []).find(a => a.id === selectedAgentId);
        return ag ? <AgentDetail agent={ag} onBack={() => setActivePage('beacon')} /> : <div>Agent Not Found</div>;
      case 'master-ops': 
        return <MasterOpsConsole onNavigate={setActivePage} onSelectContext={handleSidebarSelectContext} />;
      case 'sys-master-hives': return <HiveManager />;
      case 'sys-master-beacons': return <MasterBeaconManager />;
      case 'master-miruku': 
        return <MirukuCommand onNavigateToDetail={navigateToProject} />;
      case 'sys-orgmap': return <OrgMap />;
      case 'nexus-map': 
        return <NexusMap onSelectContext={handleSidebarSelectContext} onNavigate={setActivePage} />;
      case 'master-integrations': return <MasterIntegrations />;
      case 'master-assets': return <MasterAssetManager />;
      case 'master-members': return <MasterMembersManager />;
      case 'entity-library': return <EntityLibrary />;
      case 'schema': return <Schema />;
      case 'integrations': return <Integrations />; 
      case 'settings':
        return <Settings 
                  hives={hives}
                  beacons={beacons}
                  agents={agents}
                  onAddHive={handleAddHive}
                  onUpdateHive={handleUpdateHive}
                  onAddBeacon={handleAddBeacon}
                  onUpdateBeacon={handleUpdateBeacon}
                  onAddAgent={handleAddAgent}
                  onDeleteAgent={handleDeleteAgent}
               />;
      default: return (
        <div className="flex flex-col items-center justify-center h-[50vh] text-slate-500">
           <p className="text-lg">Page under construction: {activePage}</p>
           <button onClick={() => setActivePage('overview')} className="mt-4 text-indigo-400 hover:underline">Return Home</button>
        </div>
      );
    }
  };

  const getPageTitle = () => {
      if (selectedContext.type === 'Executive') {
          switch(activePage) {
              case 'overview': return 'Executive Dashboard';
              case 'reports': return 'Executive Reports';
              case 'alerts': return 'Strategic Alerts';
              case 'datasync': return 'Data Sync Status';
          }
      }
      switch(activePage) {
          case 'overview': return 'Command Center';
          case 'inbox': return 'Unified Inbox';
          case 'kpis': return 'KPIs & Metrics';
          case 'alerts': return 'Risk Center';
          case 'workflows': return 'Workflows';
          case 'hives': return 'Hive Manager';
          case 'members': return 'Members & Access';
          case 'beacon': return 'Beacon';
          case 'assets': return 'Asset Registry';
          case 'urlmanager': return 'URL Manager';
          case 'health': return 'Health Center';
          case 'miruku': return 'Projects (Miruku)';
          case 'settings': return 'System Registry & Config';
          case 'documentation': return 'Documentation';
          case 'schema': return 'NC Library';
          case 'master-ops': return 'Master Ops Console';
          case 'sys-master-hives': return 'Master Hive Manager';
          case 'sys-master-beacons': return 'Master Beacon Manager';
          case 'master-miruku': return 'Master Miruku Command';
          case 'sys-orgmap': return 'Master Org Map';
          case 'nexus-map': return 'Nexus Map';
          default: return 'Dashboard';
      }
  };

  // Get unique cities from the current context for global selector
  const availableLocations = Array.from(new Set([
      ...beacons.filter(b => selectedContext.type === 'Global' ? true : b.hiveId === selectedContext.id).map(b => b.location?.city),
      ...agents.filter(a => selectedContext.type === 'Global' ? true : INITIAL_BEACONS.find(b => b.id === a.beaconId)?.hiveId === selectedContext.id).map(a => a.location?.city)
  ])).filter(Boolean) as string[];

  return (
    <DataProvider 
        hives={hives} 
        beacons={beacons}
        agents={agents}
        onAddHive={handleAddHive}
        onUpdateHive={handleUpdateHive}
        onDeleteHive={handleDeleteHive}
    >
      <div className="flex h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
        <Sidebar 
          activePage={activePage} 
          onNavigate={setActivePage} 
          selectedContext={selectedContext}
          onSelectContext={handleSidebarSelectContext}
          hives={hives}
          beacons={beacons}
          agents={agents}
          onOpenAI={() => setIsAIOpen(true)}
          onSelectAgent={navigateToAgent}
          selectedAgentId={selectedAgentId}
        />

        <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
          <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md flex items-center justify-between px-6 z-20 flex-shrink-0">
            <div className="flex items-center gap-4">
              <button className="md:hidden text-slate-400"><Menu size={24} /></button>
              <div>
                  <h2 className="text-lg font-semibold text-slate-100 tracking-tight flex items-center gap-2">
                      {getPageTitle()}
                  </h2>
                  <div className="text-[10px] text-slate-500 font-mono leading-none mt-1 uppercase">
                      CONTEXT: {selectedContext.name} 
                      {selectedLocation !== 'ALL' && <span className="text-indigo-400 ml-2">[{selectedLocation} SECTOR]</span>}
                  </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* GLOBAL LOCATION DROPDOWN */}
              {availableLocations.length > 0 && (
                  <div className="relative group mr-2">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-md text-xs font-bold text-slate-400 cursor-pointer hover:border-indigo-500 transition-colors">
                          <MapPin size={14} className={selectedLocation !== 'ALL' ? "text-indigo-400" : ""} />
                          <select 
                            value={selectedLocation} 
                            onChange={(e) => setSelectedLocation(e.target.value)}
                            className="bg-transparent border-none outline-none appearance-none cursor-pointer pr-4 uppercase"
                          >
                              <option value="ALL">Global Sector</option>
                              {availableLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                          </select>
                      </div>
                  </div>
              )}

              <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
                  <input 
                      className="bg-slate-900 border border-slate-800 rounded-full pl-10 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 w-64 transition-all"
                      placeholder={`Search ${selectedContext.name}...`}
                  />
              </div>
              <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                  <Bell size={20} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center border border-slate-700 cursor-pointer shadow-lg shadow-indigo-500/20">
                  <User size={16} className="text-white" />
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6 scroll-smooth bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiMzMzQxNTUiIGZpbGwtb3BhY2l0eT0iMC4yIi8+PC9zdmc+')]">
              <div className="max-w-7xl mx-auto pb-10">
                  {/* Passing global location to specific components if needed, or using a Context in a larger build */}
                  {renderContent()}
              </div>
          </main>
          
          <AIAssistant 
              isOpen={isAIOpen} 
              onClose={() => setIsAIOpen(false)} 
              onNavigate={setActivePage} 
          />
        </div>
      </div>
    </DataProvider>
  );
};

export default App;
