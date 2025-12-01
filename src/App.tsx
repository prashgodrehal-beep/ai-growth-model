import React, { useState } from 'react';
import { 
  Shield, 
  Activity, 
  Users, 
  Repeat, 
  TrendingUp, 
  Share2, 
  Zap, 
  CheckCircle2,
  XCircle,
  LayoutDashboard,
  Cpu,
  BookOpen,
  DollarSign,
  Briefcase
} from 'lucide-react';

// --- Types & Data Models ---

type BusinessType = 'generic' | 'cybersecurity' | 'hospital';

interface Loop {
  id: string;
  name: string;
  icon: React.ElementType;
  oldWay: {
    title: string;
    description: string;
    metric: string;
  };
  aiWay: {
    title: string;
    description: string;
    mechanism: string;
    metric: string;
  };
}

interface BusinessData {
  title: string;
  description: string;
  loops: Loop[];
}

const DATA: Record<BusinessType, BusinessData> = {
  generic: {
    title: "The AI-Native Growth Framework",
    description: "The foundational architecture for system-led compounding growth. Move from linear funnels to closed loops.",
    loops: [
      {
        id: 'viral',
        name: 'Viral Loop (Awareness)',
        icon: Share2,
        oldWay: {
          title: "Paid Acquisition",
          description: "Reliant on ads, cold outbound, and buying leads. Expensive and linear.",
          metric: "Cost Per Lead (CPL)"
        },
        aiWay: {
          title: "User-Led Distribution",
          description: "Product outputs (reports, artifacts) are shared by users, attracting new users organically.",
          mechanism: "Content/Utility Sharing",
          metric: "Viral Factor (k)"
        }
      },
      {
        id: 'nurturing',
        name: 'Nurturing Loop (Urgency)',
        icon: Activity,
        oldWay: {
          title: "Time-Based Drips",
          description: "Generic 'Just checking in' emails sent on a fixed schedule regardless of prospect needs.",
          metric: "Email Open Rate"
        },
        aiWay: {
          title: "Signal-Based Triggers",
          description: "System monitors external or internal data signals to contact prospects only when relevant events occur.",
          mechanism: "Event-Based Activation",
          metric: "Lead Velocity Rate"
        }
      },
      {
        id: 'advocacy',
        name: 'Advocacy Loop (Credibility)',
        icon: Users,
        oldWay: {
          title: "Requested Referrals",
          description: "CSMs manually asking happy customers to speak to prospects.",
          metric: "NPS / References"
        },
        aiWay: {
          title: "Automated Social Proof",
          description: "The product automatically surfaces user success stories or benchmarks to the market.",
          mechanism: "Public Benchmarking",
          metric: "Advocacy Factor"
        }
      },
      {
        id: 'retention',
        name: 'Retention Loop (Habit)',
        icon: Repeat,
        oldWay: {
          title: "Contractual Lock-in",
          description: "Keeping customers because of high switching costs or long contracts.",
          metric: "Churn Rate"
        },
        aiWay: {
          title: "Daily Utility Habit",
          description: "Product integrates so deeply into daily workflows that users rely on it continuously.",
          mechanism: "Workflow Integration",
          metric: "Daily Active Users (DAU)"
        }
      },
      {
        id: 'expansion',
        name: 'Expansion Loop (Value)',
        icon: TrendingUp,
        oldWay: {
          title: "Sales-Led Upsell",
          description: "Account managers reviewing accounts to find upsell opportunities manually.",
          metric: "Expansion Revenue"
        },
        aiWay: {
          title: "Usage-Led Expansion",
          description: "Product usage automatically triggers invitations to new team members or departments.",
          mechanism: "Network Effects",
          metric: "Net Revenue Retention"
        }
      }
    ]
  },
  cybersecurity: {
    title: "Use Case: CyberSec Risk Platform",
    description: "Targeting Top-Tier Banks & Financial Institutions",
    loops: [
      {
        id: 'viral',
        name: 'Viral Loop',
        icon: Share2,
        oldWay: {
          title: "White Papers & Cold Email",
          description: "Marketing writes content, SDRs blast generic emails.",
          metric: "Open Rates"
        },
        aiWay: {
          title: "The Threat Signal",
          description: "AI detects a threat in Bank A, anonymizes it, and prompts the CISO to share the specific 'Vaccine' with peer CISOs.",
          mechanism: "Automated Intelligence Sharing",
          metric: "Viral Factor (k)"
        }
      },
      {
        id: 'nurturing',
        name: 'Nurturing Loop',
        icon: Activity,
        oldWay: {
          title: "Drip Campaigns",
          description: "Generic 'Just checking in' emails every 2 weeks.",
          metric: "Click-through Rate"
        },
        aiWay: {
          title: "Continuous External Scan",
          description: "AI monitors public attack surfaces. When a risk appears (e.g., new vendor breach), it alerts the prospect with a specific simulation.",
          mechanism: "Event-Triggered Urgency",
          metric: "Lead Velocity Rate"
        }
      },
      {
        id: 'advocacy',
        name: 'Advocacy Loop',
        icon: Users,
        oldWay: {
          title: "Manual Case Studies",
          description: "CSMs begging for references and testimonials.",
          metric: "NPS"
        },
        aiWay: {
          title: "Board-Ready Generator",
          description: "AI generates narrative-driven executive slides for the CISO to present to the Board, making them look like a hero.",
          mechanism: "Reputation Automation",
          metric: "Advocacy Factor"
        }
      },
      {
        id: 'retention',
        name: 'Retention Loop',
        icon: Repeat,
        oldWay: {
          title: "Quarterly Business Reviews",
          description: "Meetings to prove value before renewal.",
          metric: "Churn Rate"
        },
        aiWay: {
          title: "Daily Risk Ticker",
          description: "AI integrates into Slack/Teams providing a 'Clean Bill of Health' every morning. Silence becomes scary; usage becomes habit.",
          mechanism: "Daily Habit Formation",
          metric: "Gross Revenue Retention"
        }
      },
      {
        id: 'expansion',
        name: 'Expansion Loop',
        icon: TrendingUp,
        oldWay: {
          title: "Sales Cross-Sell",
          description: "Reps manually trying to find other departments to sell to.",
          metric: "Upsell Revenue"
        },
        aiWay: {
          title: "Supply Chain Contagion",
          description: "Bank requests high-risk vendors to 'validate security' via the platform. Vendors join to comply, then become customers.",
          mechanism: "Network Effect Expansion",
          metric: "Net Revenue Retention"
        }
      }
    ]
  },
  hospital: {
    title: "Use Case: HospitalOS Management",
    description: "SaaS for Hospital Efficiency & Patient Outcomes",
    loops: [
      {
        id: 'viral',
        name: 'Viral Loop',
        icon: Share2,
        oldWay: {
          title: "Medical Conferences",
          description: "Sales booths and expensive dinners.",
          metric: "Leads Collected"
        },
        aiWay: {
          title: "The Protocol Share",
          description: "AI identifies successful treatment patterns for rare cases. Doctors can anonymize and share this 'Success Protocol' with global peers instantly.",
          mechanism: "Clinical Intelligence Network",
          metric: "Viral Factor (k)"
        }
      },
      {
        id: 'nurturing',
        name: 'Nurturing Loop',
        icon: Activity,
        oldWay: {
          title: "Cold Calls to Admin",
          description: "Selling features and scheduling demos.",
          metric: "Appointments Set"
        },
        aiWay: {
          title: "The Efficiency Simulator",
          description: "AI analyzes public wait-time/ratings data. Sends Admin a report: 'You are 15% slower than regional peers. Click to simulate improvement.'",
          mechanism: "Data-Backed FOMO",
          metric: "Lead Velocity Rate"
        }
      },
      {
        id: 'advocacy',
        name: 'Advocacy Loop',
        icon: Users,
        oldWay: {
          title: "Reference Calls",
          description: "Connecting prospects with current clients manually.",
          metric: "Reference Count"
        },
        aiWay: {
          title: "The Grant Winner",
          description: "AI auto-drafts data-rich applications for government grants or budget approvals, helping Dept Heads secure funding easily.",
          mechanism: "Career Success Automation",
          metric: "Advocacy Factor"
        }
      },
      {
        id: 'retention',
        name: 'Retention Loop',
        icon: Repeat,
        oldWay: {
          title: "Contract Lock-in",
          description: "Relying on high switching costs to keep clients.",
          metric: "Contract Length"
        },
        aiWay: {
          title: "The Shift Savior",
          description: "AI predicts patient surges 24h in advance and auto-optimizes nurse staffing rosters. Becomes indispensable for Unit Managers.",
          mechanism: "Operational Dependency",
          metric: "Daily Active Users (DAU)"
        }
      },
      {
        id: 'expansion',
        name: 'Expansion Loop',
        icon: TrendingUp,
        oldWay: {
          title: "Site Licensing",
          description: "Negotiating broad deals for multiple hospitals.",
          metric: "ACV"
        },
        aiWay: {
          title: "The Interoperability Bridge",
          description: "When transferring patients to specialists outside the network, the system sends a 'Secure Continuity Packet'. Specialists adopt to view it.",
          mechanism: "Referral-Led Growth",
          metric: "Network Penetration"
        }
      }
    ]
  }
};

// --- Components ---

const LoopCard = ({ loop, isActive, onClick, isAiMode }: { loop: Loop, isActive: boolean, onClick: () => void, isAiMode: boolean }) => {
  return (
    <div 
      onClick={onClick}
      className={`relative cursor-pointer transition-all duration-300 transform hover:scale-102 border rounded-xl p-5 h-full flex flex-col
        ${isActive 
          ? 'bg-white border-blue-500 shadow-xl ring-2 ring-blue-100' 
          : 'bg-slate-50 border-slate-200 hover:border-blue-300 hover:shadow-md'
        }
      `}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}`}>
          <loop.icon size={24} />
        </div>
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {loop.name}
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 mb-2">{loop.name}</h3>
      
      <div className="flex-grow">
        <div className={`transition-opacity duration-500 ${isAiMode ? 'opacity-100' : 'opacity-40 grayscale'}`}>
          <p className="text-sm font-semibold text-blue-700 mb-1">AI-Native Approach:</p>
          <p className="text-sm text-slate-600 line-clamp-3">{loop.aiWay.title}</p>
        </div>
        
        {!isAiMode && (
          <div className="mt-2 pt-2 border-t border-slate-200">
             <p className="text-sm font-semibold text-slate-500 mb-1">Traditional SaaS:</p>
             <p className="text-xs text-slate-400">{loop.oldWay.title}</p>
          </div>
        )}
      </div>

      {isActive && (
        <div className="absolute -top-3 -right-3">
           <span className="flex h-6 w-6 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-6 w-6 bg-blue-500 justify-center items-center text-white">
              <CheckCircle2 size={14} />
            </span>
          </span>
        </div>
      )}
    </div>
  );
};

const SimulationDashboard = ({ activeLoops, isAiMode }: { activeLoops: string[], isAiMode: boolean }) => {
  // Input State
  const [baseRevenue, setBaseRevenue] = useState<number>(10); // $M
  const [baseEfficiency, setBaseEfficiency] = useState<number>(150); // $k
  
  // Calculate multipliers based on active loops
  // In "Old" mode, loops add linear value. In "AI" mode, they compound.
  const loopCount = activeLoops.length;
  
  const revenueMultiplier = isAiMode 
    ? Math.pow(1.25, loopCount) // Exponential for AI
    : 1 + (loopCount * 0.1);    // Linear for Old
    
  const efficiencyMultiplier = isAiMode
    ? 1 + (loopCount * 0.3)     // High efficiency gain
    : 1 + (loopCount * 0.05);   // Low efficiency gain

  const projectedARR = (baseRevenue * revenueMultiplier).toFixed(1);
  const projectedEff = (baseEfficiency * efficiencyMultiplier).toFixed(0);
  const growthRate = isAiMode ? (loopCount * 25) : (loopCount * 8);

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b border-slate-700 pb-4 gap-4">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="text-emerald-400" />
          <h3 className="text-xl font-bold">Growth Simulation Engine</h3>
        </div>
        
        {/* Dynamic Inputs */}
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex flex-col gap-1">
             <label className="text-xs text-slate-400 flex items-center gap-1"><DollarSign size={10}/> Current ARR ($M)</label>
             <input 
               type="number" 
               value={baseRevenue}
               onChange={(e) => setBaseRevenue(Number(e.target.value))}
               className="bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm w-24 focus:outline-none focus:border-blue-500 text-white"
             />
          </div>
          <div className="flex flex-col gap-1">
             <label className="text-xs text-slate-400 flex items-center gap-1"><Briefcase size={10}/> Rev/Employee ($k)</label>
             <input 
               type="number" 
               value={baseEfficiency}
               onChange={(e) => setBaseEfficiency(Number(e.target.value))}
               className="bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm w-24 focus:outline-none focus:border-blue-500 text-white"
             />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Projected ARR (3 yrs)</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-white">${projectedARR}M</span>
            <span className={`text-sm mb-1 ${isAiMode ? 'text-emerald-400' : 'text-yellow-400'}`}>
              {isAiMode ? 'Exponential' : 'Linear'}
            </span>
          </div>
          <div className="w-full bg-slate-700 h-2 rounded-full mt-3 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${isAiMode ? 'bg-emerald-500' : 'bg-yellow-500'}`}
              style={{ width: `${Math.min((parseFloat(projectedARR)/(baseRevenue * 4))*100, 100)}%` }}
            ></div>
          </div>
        </div>

        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Rev Per Employee</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-white">${projectedEff}k</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Target: {isAiMode ? '>$500k (AI-Native)' : '$150k (SaaS Avg)'}
          </p>
          <div className="w-full bg-slate-700 h-2 rounded-full mt-3 overflow-hidden">
             <div 
              className={`h-full rounded-full transition-all duration-1000 ${isAiMode ? 'bg-blue-500' : 'bg-orange-500'}`}
              style={{ width: `${Math.min((parseInt(projectedEff)/1000)*100, 100)}%` }}
            ></div>
          </div>
        </div>

        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Year-over-Year Growth</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-white">{growthRate}%</span>
            <TrendingUp size={20} className={isAiMode ? 'text-emerald-400' : 'text-slate-400'} />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Velocity Indicator
          </p>
          
        </div>
      </div>

      <div className="mt-6 p-4 bg-slate-800/50 rounded-lg text-sm text-slate-300 flex items-start gap-3">
         <Cpu className={`mt-1 flex-shrink-0 ${isAiMode ? 'text-blue-400' : 'text-slate-500'}`} size={18} />
         <div>
           <span className="font-bold text-white">System Status: </span>
           {isAiMode 
             ? "Loops are compounding. Data from one stage is automatically feeding the next. Headcount grows slower than revenue."
             : "Linear growth detected. Revenue growth requires proportional headcount increase. Risk of stalling."
            }
         </div>
      </div>
    </div>
  );
};

export default function GrowthModelBuilder() {
  const [businessType, setBusinessType] = useState<BusinessType>('generic');
  const [activeLoopId, setActiveLoopId] = useState<string>('viral');
  const [enabledLoops, setEnabledLoops] = useState<string[]>([]);
  const [isAiMode, setIsAiMode] = useState(false);

  const currentData = DATA[businessType];
  const activeLoopData = currentData.loops.find(l => l.id === activeLoopId);

  const toggleLoop = (id: string) => {
    setActiveLoopId(id);
    if (!enabledLoops.includes(id)) {
      setEnabledLoops([...enabledLoops, id]);
    }
  };

  const handleTypeChange = (type: BusinessType) => {
    setBusinessType(type);
    setEnabledLoops([]);
    setActiveLoopId('viral');
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <TrendingUp size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">AI-Native Growth Architect</h1>
              <p className="text-xs text-slate-500">Based on "Growth in the Age of AI"</p>
            </div>
          </div>
          
          <div className="flex items-center bg-slate-100 p-1 rounded-lg overflow-x-auto">
            <button
              onClick={() => handleTypeChange('generic')}
              className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-all ${businessType === 'generic' ? 'bg-white shadow text-blue-700' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <span className="flex items-center gap-2"><BookOpen size={14}/> Generic Framework</span>
            </button>
            <button
              onClick={() => handleTypeChange('cybersecurity')}
              className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-all ${businessType === 'cybersecurity' ? 'bg-white shadow text-blue-700' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <span className="flex items-center gap-2"><Shield size={14}/> Cybersecurity</span>
            </button>
            <button
              onClick={() => handleTypeChange('hospital')}
              className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-all ${businessType === 'hospital' ? 'bg-white shadow text-blue-700' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <span className="flex items-center gap-2"><Activity size={14}/> Hospital Mgmt</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Intro Section */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            {currentData.title}
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            {currentData.description}
          </p>

          {/* AI Mode Toggle */}
          <div className="flex justify-center mb-8">
            <div 
              onClick={() => setIsAiMode(!isAiMode)}
              className={`cursor-pointer select-none group flex items-center gap-4 px-6 py-3 rounded-full border-2 transition-all duration-300 ${isAiMode ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-300 bg-white'}`}
            >
              <span className={`text-sm font-bold ${isAiMode ? 'text-slate-400' : 'text-slate-800'}`}>Legacy SaaS Mode</span>
              <div className={`w-14 h-8 flex items-center rounded-full p-1 duration-300 ${isAiMode ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                <div className={`bg-white w-6 h-6 rounded-full shadow-md transform duration-300 ${isAiMode ? 'translate-x-6' : ''}`}></div>
              </div>
              <span className={`text-sm font-bold flex items-center gap-2 ${isAiMode ? 'text-emerald-700' : 'text-slate-400'}`}>
                AI-Native Mode <Zap size={16} className={isAiMode ? 'fill-emerald-700' : ''} />
              </span>
            </div>
          </div>
        </div>

        {/* Dashboard Simulation */}
        <div className="mb-12">
          <SimulationDashboard activeLoops={enabledLoops} isAiMode={isAiMode} />
        </div>

        {/* Two Column Layout: Loop Selector & Detail View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Loop Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentData.loops.map((loop) => (
              <LoopCard 
                key={loop.id} 
                loop={loop} 
                isActive={activeLoopId === loop.id} 
                onClick={() => toggleLoop(loop.id)}
                isAiMode={isAiMode}
              />
            ))}
          </div>

          {/* Right: Detailed Analysis */}
          <div className="lg:col-span-7">
            {activeLoopData && (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden sticky top-24">
                <div className="bg-slate-50 border-b border-slate-100 p-6 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                     <div className="p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200">
                        <activeLoopData.icon size={28} />
                     </div>
                     <div>
                       <h3 className="text-2xl font-bold text-slate-800">{activeLoopData.name}</h3>
                       <p className="text-sm text-slate-500">Growth Mechanism Engine</p>
                     </div>
                  </div>
                  <div className="text-right hidden sm:block">
                     <span className="block text-xs font-bold text-slate-400 uppercase">Primary Metric</span>
                     <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                       {isAiMode ? activeLoopData.aiWay.metric : activeLoopData.oldWay.metric}
                     </span>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  {/* Comparison View */}
                  <div className="flex flex-col gap-6 relative">
                    
                    {/* The Connector Line */}
                    <div className="absolute left-6 top-12 bottom-12 w-0.5 bg-slate-200 hidden md:block"></div>

                    {/* OLD WAY */}
                    <div className={`relative pl-0 md:pl-16 transition-opacity duration-500 ${isAiMode ? 'opacity-40' : 'opacity-100'}`}>
                      <div className="hidden md:flex absolute left-0 top-0 w-12 h-12 bg-slate-100 border border-slate-300 rounded-full items-center justify-center z-10">
                        <XCircle size={20} className="text-slate-400" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-2">The Legacy Way (Linear)</h4>
                      <h5 className="text-lg font-bold text-slate-800 mb-1">{activeLoopData.oldWay.title}</h5>
                      <p className="text-slate-600 leading-relaxed">{activeLoopData.oldWay.description}</p>
                    </div>

                    {/* AI WAY */}
                    <div className={`relative pl-0 md:pl-16 transition-all duration-500 transform ${isAiMode ? 'scale-100 opacity-100' : 'scale-95 opacity-50 grayscale'}`}>
                       <div className={`hidden md:flex absolute left-0 top-0 w-12 h-12 rounded-full items-center justify-center z-10 transition-colors duration-300 ${isAiMode ? 'bg-emerald-100 border-emerald-500 border-2' : 'bg-slate-100 border border-slate-300'}`}>
                        <Zap size={20} className={isAiMode ? 'text-emerald-600 fill-emerald-600' : 'text-slate-400'} />
                      </div>
                      <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wide mb-2 flex items-center gap-2">
                         The AI-Native Way (Compound)
                         {isAiMode && <span className="animate-pulse bg-emerald-500 w-2 h-2 rounded-full"></span>}
                      </h4>
                      <h5 className="text-xl font-bold text-slate-900 mb-2">{activeLoopData.aiWay.title}</h5>
                      <p className="text-slate-700 leading-relaxed mb-4">{activeLoopData.aiWay.description}</p>
                      
                      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                        <p className="text-xs font-bold text-blue-400 uppercase mb-1">How it works</p>
                        <p className="text-blue-900 font-medium italic">"{activeLoopData.aiWay.mechanism}"</p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Footer Action */}
                <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center">
                  <p className="text-xs text-slate-500">
                    {enabledLoops.includes(activeLoopId) ? 'Loop Active & Compounding' : 'Click loop to activate simulation'}
                  </p>
                  <button 
                    onClick={() => setIsAiMode(!isAiMode)}
                    className="text-sm text-blue-600 font-medium hover:underline"
                  >
                    {isAiMode ? 'Reset to Legacy View' : 'Switch to AI View'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}