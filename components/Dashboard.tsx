
import React, { useState } from 'react';
import { 
  Search, BarChart2, Zap, MessageSquare, ShoppingBag, 
  Lightbulb, Layers, Shield, PieChart, 
  Settings, HelpCircle, ChevronDown, User, ArrowUpRight, 
  MoreHorizontal, Download, FileText, Globe, CheckCircle2,
  AlertCircle, TrendingUp, Filter, Plus, Edit3, ExternalLink,
  Cpu, Database, Target, Smile, ArrowRight, Share2, Info, Eye,
  // Added missing GitBranch icon to imports
  Copy, ChevronLeft, Sparkles, Layout, Code, Terminal, Clock, GitBranch
} from 'lucide-react';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, 
    Tooltip as RechartsTooltip, ResponsiveContainer, 
    AreaChart, Area
} from 'recharts';
import { DashboardSection, ContentTab, EditorTab } from '../types';

const chartData = [
  { date: 'Nov 10', current: 68 },
  { date: 'Nov 11', current: 71 },
  { date: 'Nov 12', current: 65 },
  { date: 'Nov 13', current: 70 },
  { date: 'Nov 14', current: 69 },
  { date: 'Nov 15', current: 73 },
  { date: 'Nov 16', current: 72 },
];

const Dashboard: React.FC<{ initialBrand: string }> = ({ initialBrand }) => {
  const [section, setSection] = useState<DashboardSection>('Overview');
  const [activeBrand] = useState(initialBrand || 'Nike');
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const renderContent = () => {
    if (isEditorOpen) return <AEOEditor onClose={() => setIsEditorOpen(false)} />;

    switch (section) {
      case 'EngineInsights': return <AnswerEngineInsightsView brand={activeBrand} />;
      case 'Content': return <ContentModuleView onOpenEditor={() => setIsEditorOpen(true)} />;
      case 'PromptVolumes': return <PromptVolumesView />;
      case 'Opportunities': return <OpportunitiesView brand={activeBrand} />;
      case 'Overview':
      default: return <OverviewView brand={activeBrand} />;
    }
  };

  return (
    <div className="flex h-screen bg-white text-slate-900 overflow-hidden font-inter">
      {/* Sidebar Nav */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
               <div className="w-6 h-6 bg-black rounded flex items-center justify-center text-white text-xs font-bold">N</div>
               <span className="font-bold text-sm">{activeBrand}</span>
               <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
          </div>
          
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search" className="w-full bg-slate-50 border border-slate-100 rounded-lg py-2 pl-9 pr-3 text-xs outline-none focus:ring-1 focus:ring-black/5" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-300">⌘ K</span>
          </div>

          <nav className="space-y-8">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Analytics</p>
              <div className="space-y-1">
                <NavItem icon={<Layout className="w-4 h-4" />} label="Overview" active={section === 'Overview'} onClick={() => setSection('Overview')} />
                <NavItem icon={<Zap className="w-4 h-4" />} label="Answer Engine Insights" active={section === 'EngineInsights'} onClick={() => setSection('EngineInsights')} />
                <NavItem icon={<MessageSquare className="w-4 h-4" />} label="Prompt Volumes" active={section === 'PromptVolumes'} onClick={() => setSection('PromptVolumes')} />
                <NavItem icon={<Cpu className="w-4 h-4" />} label="Agent Analytics" active={section === 'AgentAnalytics'} onClick={() => setSection('AgentAnalytics')} />
                <NavItem icon={<ShoppingBag className="w-4 h-4" />} label="Shopping" active={section === 'Shopping'} onClick={() => setSection('Shopping')} />
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Action</p>
              <div className="space-y-1">
                <NavItem icon={<Lightbulb className="w-4 h-4" />} label="Opportunities" active={section === 'Opportunities'} onClick={() => setSection('Opportunities')} />
                <NavItem icon={<FileText className="w-4 h-4" />} label="Content" active={section === 'Content'} onClick={() => setSection('Content')} />
                <NavItem icon={<GitBranch className="w-4 h-4" />} label="Workflows" badge="Alpha" active={section === 'Workflows'} onClick={() => setSection('Workflows')} />
                <NavItem icon={<Shield className="w-4 h-4" />} label="Brand Hub" active={section === 'BrandHub'} onClick={() => setSection('BrandHub')} />
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Reports</p>
              <div className="space-y-1">
                <NavItem icon={<BarChart2 className="w-4 h-4" />} label="Custom Reports" badge="Beta" active={section === 'CustomReports'} onClick={() => setSection('CustomReports')} />
              </div>
            </div>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-50 space-y-4">
          <NavItem icon={<HelpCircle className="w-4 h-4" />} label="Support" />
          <NavItem icon={<Info className="w-4 h-4" />} label="What's New?" />
          <div className="flex items-center gap-3 pt-4">
             <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold">LL</div>
             <span className="text-xs font-semibold">Luke Lotardo</span>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 overflow-y-auto bg-white">
        {renderContent()}
      </main>
    </div>
  );
};

// --- SUB-VIEWS ---

// Defined OverviewView component to fix missing component error
const OverviewView = ({ brand }: { brand: string }) => (
  <div className="p-10 space-y-10 animate-in fade-in">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">Good morning, Luke</h1>
      <div className="flex gap-4">
        <FilterDropdown label="Last 30 days" />
      </div>
    </div>
    
    <div className="grid grid-cols-3 gap-6">
      <div className="p-6 border border-slate-100 rounded-xl bg-white shadow-sm">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Visibility Index</p>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold">72.9%</span>
          <span className="text-emerald-500 font-bold text-xs mb-1">+0.7%</span>
        </div>
      </div>
      <div className="p-6 border border-slate-100 rounded-xl bg-white shadow-sm">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Citations</p>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold">4.2k</span>
          <span className="text-emerald-500 font-bold text-xs mb-1">+12%</span>
        </div>
      </div>
      <div className="p-6 border border-slate-100 rounded-xl bg-white shadow-sm">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Engine Share</p>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold">14.5%</span>
          <span className="text-rose-500 font-bold text-xs mb-1">-2.1%</span>
        </div>
      </div>
    </div>
    
    <AnswerEngineInsightsView brand={brand} />
  </div>
);

const AnswerEngineInsightsView = ({ brand }: any) => {
  const [tab, setTab] = useState('Visibility');
  const tabs = ['Visibility', 'Prompts', 'Platforms', 'Regions', 'Personas', 'Sentiment', 'Citations', 'Query Fanouts'];

  return (
    <div className="p-10 space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-black rounded flex items-center justify-center text-white text-[10px] font-bold">{brand[0]}</div>
          <h1 className="text-xl font-bold">{brand}</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-xs font-bold text-slate-500">Settings</button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold">
            <Download className="w-4 h-4" /> Export 6.2k answers
          </button>
        </div>
      </div>

      <div className="border-b border-slate-100 flex gap-8">
        {tabs.map(t => (
          <button 
            key={t}
            onClick={() => setTab(t)}
            className={`pb-4 text-sm font-semibold transition-all relative ${tab === t ? 'text-black' : 'text-slate-400 hover:text-slate-600'}`}
          >
            {t}
            {tab === t && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-black" />}
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        <FilterDropdown label="Last 7 Days" />
        <span className="text-slate-300 self-center">vs.</span>
        <FilterDropdown label="Previous Period" />
        <FilterDropdown label="Daily" />
        <div className="flex-1" />
        <div className="flex gap-2">
           <FilterDropdown icon={<Database className="w-3 h-3" />} label="Topics" />
           <FilterDropdown icon={<Layout className="w-3 h-3" />} label="Platforms" />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-8">
            <h3 className="font-bold">Visibility Score</h3>
            <Info className="w-4 h-4 text-slate-300" />
          </div>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-3xl font-bold">72.9%</span>
            <span className="text-emerald-500 font-bold text-sm">+0.7%</span>
            <Info className="w-3 h-3 text-slate-300" />
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis hide />
                <Area type="monotone" dataKey="current" stroke="#3b82f6" strokeWidth={2} fillOpacity={0.1} fill="#3b82f6" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-6 mt-4">
             <label className="flex items-center gap-2 text-xs font-semibold"><input type="checkbox" checked /> Current Period</label>
             <label className="flex items-center gap-2 text-xs font-semibold text-slate-400"><input type="checkbox" /> Previous Period</label>
             <label className="flex items-center gap-2 text-xs font-semibold text-slate-400"><input type="checkbox" /> Compare competitors</label>
          </div>
        </div>

        <div className="col-span-4 bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold">Visibility Score Rank</h3>
            <Info className="w-4 h-4 text-slate-300" />
          </div>
          <h2 className="text-2xl font-bold mb-8">#1 <span className="text-slate-300">—</span></h2>
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 font-bold uppercase tracking-widest border-b pb-2">
              <tr><th className="pb-3">Asset</th><th className="pb-3 text-right">Visibility Score</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-semibold">
              <RankRow name={brand} score="72.9%" change="+0.7%" owned />
              <RankRow name="Adidas" score="51.7%" change="+1.3%" />
              <RankRow name="New Balance" score="30.4%" change="-0.5%" />
              <RankRow name="Puma" score="23.2%" change="-0.8%" />
            </tbody>
          </table>
          <button className="w-full mt-6 py-2 border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-50">Expand</button>
        </div>
      </div>
    </div>
  );
};

const ContentModuleView = ({ onOpenEditor }: any) => {
  const [tab, setTab] = useState<ContentTab>('GenerateContent');
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-10 space-y-10">
      <h1 className="text-2xl font-bold">Content</h1>
      
      <div className="border-b border-slate-100 flex gap-8">
        <button onClick={() => setTab('GenerateContent')} className={`pb-4 text-sm font-semibold relative ${tab === 'GenerateContent' ? 'text-black' : 'text-slate-400'}`}>
          Generate Content {tab === 'GenerateContent' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-black" />}
        </button>
        <button onClick={() => setTab('Tools')} className={`pb-4 text-sm font-semibold relative ${tab === 'Tools' ? 'text-black' : 'text-slate-400'}`}>
          Tools {tab === 'Tools' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-black" />}
        </button>
      </div>

      <div className="space-y-6">
        <h3 className="font-bold">Start a New Project</h3>
        <div className="grid grid-cols-2 gap-8">
          <ProjectCard 
            icon={<Plus className="w-5 h-5" />} 
            title="Create" 
            desc="Generate high-performing AEO content in minutes." 
            btnText="Create New Content"
            onClick={() => setShowModal(true)}
          />
          <ProjectCard 
            icon={<Zap className="w-5 h-5" />} 
            title="Optimize" 
            badge="Beta" 
            desc="Use NextSEO AI to enhance your content to boost visibility." 
            btnText="Optimize Existing Content"
          />
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50/50 border-b flex justify-between items-center">
            <span className="text-xs font-bold text-slate-400">Showing 1 - 4 of 4 items</span>
            <button className="flex items-center gap-2 text-xs font-bold text-slate-500"><Filter className="w-3 h-3" /> Refresh table</button>
        </div>
        <table className="w-full text-left text-xs font-semibold">
          <thead className="bg-white text-slate-400 uppercase tracking-widest font-bold">
            <tr>
              <th className="p-4 pl-8">Title</th>
              <th className="p-4">Status</th>
              <th className="p-4">Template</th>
              <th className="p-4">Updated</th>
              <th className="p-4 pr-8 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            <ProjectRow 
              title="Stop Sore Feet: How to Break In Nike Football Boots Pain-Free" 
              status="Completed" 
              template="Blog Post" 
              updated="6 days ago" 
              onClick={onOpenEditor}
            />
            <ProjectRow 
              title="Outdoor Basketball Shoes Checklist: Durability, Traction, and Comfort" 
              status="Completed" 
              template="Blog Post" 
              updated="6 days ago" 
            />
          </tbody>
        </table>
      </div>

      {showModal && <TemplateModal onClose={() => setShowModal(false)} onSelect={onOpenEditor} />}
    </div>
  );
};

const AEOEditor = ({ onClose }: any) => {
    const [activeTab, setActiveTab] = useState<EditorTab>('ContentBrief');
    return (
        <div className="h-full flex flex-col bg-white">
            <header className="h-16 border-b border-slate-100 px-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="flex items-center gap-2 text-xs font-bold text-slate-400">
                        <ChevronLeft className="w-4 h-4" /> Back
                    </button>
                    <span className="text-sm font-bold truncate max-w-xs">Stop Sore Feet: How to Break In Nike Football Boots Pain-Free</span>
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded text-[10px] font-bold">Document saved</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg">
                        <div className="w-2 h-2 rounded-full bg-orange-400" />
                        <span className="text-xs font-bold">Draft</span>
                        <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold">
                        <Copy className="w-4 h-4" /> Copy <ChevronDown className="w-3 h-3 text-slate-400" />
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold">
                        <Download className="w-4 h-4" /> Export <ChevronDown className="w-3 h-3 text-slate-400" />
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <div className="flex-1 overflow-y-auto p-20 bg-slate-50/30">
                    <div className="max-w-3xl mx-auto bg-white border border-slate-100 rounded-xl shadow-sm p-16 min-h-screen">
                        <div className="flex gap-4 mb-12 border-b border-slate-50 pb-4">
                            <button onClick={() => setActiveTab('ContentBrief')} className={`text-xs font-bold relative pb-4 ${activeTab === 'ContentBrief' ? 'text-black' : 'text-slate-400'}`}>
                                Content Brief {activeTab === 'ContentBrief' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
                            </button>
                            <button onClick={() => setActiveTab('FinalDraft')} className={`text-xs font-bold relative pb-4 ${activeTab === 'FinalDraft' ? 'text-black' : 'text-slate-400'}`}>
                                Final Draft {activeTab === 'FinalDraft' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
                            </button>
                        </div>
                        
                        <div className="space-y-8 font-inter">
                            <h1 className="text-4xl font-bold leading-tight">Stop Sore Feet: How to Break In Nike Football Boots Pain-Free</h1>
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold">Strategic Overview</h3>
                                <div className="space-y-4 text-sm text-slate-600">
                                    <p><strong className="text-black">Target topic:</strong> Soccer (football)</p>
                                    <p><strong className="text-black">Target prompts:</strong> How to break in new football boots without blisters</p>
                                    <p><strong className="text-black">Target platforms:</strong> ChatGPT</p>
                                    <div>
                                        <p className="font-bold text-black mb-2">Top-cited pages:</p>
                                        <ul className="list-disc pl-5 space-y-1 text-blue-500 underline">
                                            <li>prodirectsport.com/soccer/articles/advice/how-to-break-in-new-football-boots/</li>
                                            <li>footballeffect.com/10-tips-to-avoid-blisters-from-soccer-cleats/</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-[380px] border-l border-slate-100 flex flex-col bg-white">
                    <div className="border-b border-slate-100 flex p-1">
                        {['AEO', 'History', 'Workflow', 'Inputs'].map(t => (
                            <button key={t} className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest ${t === 'Workflow' ? 'border-b-2 border-black text-black' : 'text-slate-400'}`}>{t}</button>
                        ))}
                    </div>
                    <div className="p-6 space-y-8 overflow-y-auto">
                        <div className="space-y-2">
                             <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                <span>Workflow Progress</span>
                                <span>9 / 9 completed</span>
                             </div>
                             <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="w-full h-full bg-emerald-500 rounded-full" />
                             </div>
                             <span className="text-[10px] font-bold text-slate-300">100%</span>
                        </div>

                        <div className="space-y-1 relative">
                            <div className="absolute left-[11px] top-6 bottom-6 w-px border-l border-dashed border-slate-200" />
                            <WorkflowStep label="Starting workflow" completed />
                            <WorkflowStep label="Gathering citations" completed />
                            <WorkflowStep label="Perplexity research" completed />
                            <WorkflowStep label="Research output" completed />
                            <WorkflowStep label="Analyze research" completed />
                            <WorkflowStep label="Extract outline" completed />
                            <WorkflowStep label="Build brief" completed />
                            <WorkflowStep label="Add metadata" completed />
                            <WorkflowStep label="Workflow completed" completed />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- ATOMIC COMPONENTS ---

const NavItem = ({ icon, label, active, badge, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all ${active ? 'bg-slate-100 text-black font-bold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
    <div className="flex items-center gap-3">
      <span className={active ? 'text-black' : 'text-slate-400'}>{icon}</span>
      <span className="text-xs font-semibold">{label}</span>
    </div>
    {badge && <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold uppercase ${badge === 'Alpha' ? 'bg-blue-50 text-blue-500' : 'bg-orange-50 text-orange-500'}`}>{badge}</span>}
  </button>
);

const FilterDropdown = ({ icon, label }: any) => (
    <div className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg bg-white shadow-sm cursor-pointer hover:bg-slate-50">
        {icon}
        <span className="text-xs font-bold">{label}</span>
        <ChevronDown className="w-3 h-3 text-slate-400" />
    </div>
);

const RankRow = ({ name, score, change, owned }: any) => (
    <tr className="hover:bg-slate-50 transition-colors">
        <td className="py-4">
            <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded flex items-center justify-center text-[10px] text-white font-bold ${owned ? 'bg-black' : 'bg-slate-300'}`}>{name[0]}</div>
                <span className="font-bold">{name}</span>
                {owned && <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[9px] font-bold text-slate-500 uppercase">Owned</span>}
            </div>
        </td>
        <td className="py-4 text-right">
            <div className="flex flex-col items-end">
                <span className="font-bold">{score}</span>
                <span className={`${change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'} text-[10px] font-bold`}>{change}</span>
            </div>
        </td>
    </tr>
);

const ProjectCard = ({ icon, title, badge, desc, btnText, onClick }: any) => (
    <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm flex flex-col items-center text-center group">
        <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-all">
            {icon}
        </div>
        <div className="flex items-center gap-2 mb-2">
            <h4 className="font-bold">{title}</h4>
            {badge && <span className="px-1.5 py-0.5 bg-blue-50 text-blue-500 rounded text-[9px] font-bold uppercase">{badge}</span>}
        </div>
        <p className="text-xs text-slate-400 mb-8 max-w-[200px]">{desc}</p>
        <button onClick={onClick} className="w-full py-3 bg-black text-white rounded-lg text-xs font-bold hover:bg-black/90 active:scale-[0.98] transition-all">
            {btnText}
        </button>
    </div>
);

const ProjectRow = ({ title, status, template, updated, onClick }: any) => (
    <tr onClick={onClick} className="hover:bg-slate-50 cursor-pointer group">
        <td className="p-4 pl-8">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-50 rounded flex items-center justify-center border group-hover:bg-white transition-all">
                    <FileText className="w-4 h-4 text-slate-400" />
                </div>
                <span className="font-bold group-hover:text-blue-600 transition-colors">{title}</span>
            </div>
        </td>
        <td className="p-4">
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded text-[10px] font-bold uppercase">{status}</span>
        </td>
        <td className="p-4 text-slate-400">{template}</td>
        <td className="p-4 text-slate-400">{updated}</td>
        <td className="p-4 pr-8 text-right"><MoreHorizontal className="w-4 h-4 text-slate-300 inline-block" /></td>
    </tr>
);

const WorkflowStep = ({ label, completed }: any) => (
    <div className="flex items-center gap-4 p-3 bg-white border border-slate-100 rounded-xl shadow-sm z-10">
        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${completed ? 'bg-emerald-500' : 'bg-slate-100'}`}>
            <CheckCircle2 className={`w-3 h-3 ${completed ? 'text-white' : 'text-slate-300'}`} />
        </div>
        <span className={`text-xs font-semibold ${completed ? 'text-slate-900' : 'text-slate-400'}`}>{label}</span>
        <div className="flex-1" />
        {completed && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
    </div>
);

const TemplateModal = ({ onClose, onSelect }: any) => (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-10 font-inter">
        <div className="bg-white w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl flex h-[700px]">
            <aside className="w-64 border-r border-slate-100 p-8 space-y-8 bg-slate-50/50">
                <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Favorite templates</p>
                    <p className="text-[10px] text-slate-400 italic">No templates marked as favorites. Your favorites will appear here.</p>
                </div>
            </aside>
            <div className="flex-1 flex flex-col">
                <header className="p-8 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Generate content using templates</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-black">✕</button>
                </header>
                <div className="p-8 overflow-y-auto space-y-8">
                    <div className="flex gap-2">
                        {['Show all', 'Informational', 'Comparative', 'Social', 'Transactional'].map(f => (
                            <button key={f} className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${f === 'Show all' ? 'bg-black text-white border-black' : 'bg-white text-slate-400 border-slate-200'}`}>{f}</button>
                        ))}
                    </div>
                    <div className="grid grid-cols-3 gap-6">
                        <TemplateCard title="Smart Suggestion" desc="NextSEO will select the content type based on the top-cited pages." onSelect={onSelect} />
                        <TemplateCard title="Blog Post" badge="New" desc="Engage and convert your audience with informative blog content." onSelect={onSelect} />
                        <TemplateCard title="Listicle" badge="New" desc="Create eye-catching, shareable lists on any relevant topic." onSelect={onSelect} />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const TemplateCard = ({ title, badge, desc, onSelect }: any) => (
    <div className="border border-slate-100 rounded-xl p-6 hover:border-black hover:shadow-lg transition-all flex flex-col group h-full">
        <div className="flex justify-between items-start mb-6">
            <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest rounded">Profound</span>
            <MoreHorizontal className="w-4 h-4 text-slate-300" />
        </div>
        <div className="w-full aspect-square bg-slate-50 rounded-lg mb-6 border border-slate-100 flex items-center justify-center relative">
            <div className="w-12 h-16 bg-white border border-slate-200 rounded p-2 flex flex-col gap-1">
                <div className="w-4 h-4 bg-slate-100 rounded flex items-center justify-center"><Plus className="w-3 h-3 text-slate-300" /></div>
                <div className="w-full h-1 bg-slate-100" />
                <div className="w-2/3 h-1 bg-slate-100" />
            </div>
        </div>
        <div className="flex items-center gap-2 mb-2">
            <h4 className="font-bold text-sm">{title}</h4>
            {badge && <span className="text-[9px] font-bold text-blue-500 uppercase">{badge}</span>}
        </div>
        <p className="text-[11px] text-slate-400 mb-6 flex-1">{desc}</p>
        <button onClick={onSelect} className="w-full py-2.5 bg-white border border-slate-200 rounded-lg text-xs font-bold hover:bg-black hover:text-white transition-all">Use this template</button>
    </div>
);

const OpportunitiesView = ({ brand }: any) => (
    <div className="p-20 text-center space-y-6 animate-in fade-in">
        <Sparkles className="w-12 h-12 text-blue-500 mx-auto" />
        <h2 className="text-3xl font-bold">AEO Opportunities for {brand}</h2>
        <p className="text-slate-400 max-w-md mx-auto">We've identified 12 areas where your brand isn't being cited. Optimizing these topics will boost your engine visibility index.</p>
    </div>
);

const PromptVolumesView = () => <div className="p-20 text-center text-slate-300 font-bold italic text-4xl">Prompt Library Loading...</div>;
const SentimentView = () => <div className="p-20 text-center text-slate-300 font-bold italic text-4xl">Sentiment Analysis Loading...</div>;

export default Dashboard;
