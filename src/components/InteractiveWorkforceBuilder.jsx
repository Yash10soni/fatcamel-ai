import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  Sparkles,
  Send,
  Zap,
  CheckCircle2,
  DollarSign,
  Clock,
  TrendingUp,
  Cpu,
  RefreshCw,
  Terminal,
  ArrowRight,
  Sliders
} from 'lucide-react';
import { neuralNodes } from '../assets/images';

export default function InteractiveWorkforceBuilder({ onOpenAuditModal }) {
  // Configurator state
  const [activeRole, setActiveRole] = useState('support');
  const [promptInput, setPromptInput] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);

  // ROI Calculator state
  const [teamSize, setTeamSize] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(45);
  const [weeklyHoursPerPerson, setWeeklyHoursPerPerson] = useState(12);

  const roles = [
    {
      id: 'support',
      name: 'Tier-1 Support Bot',
      icon: Bot,
      defaultPrompt: 'A customer is asking for a refund for order #8492 due to shipping delay.',
      description: 'Resolves customer issues instantly via RAG across knowledge bases.',
      toolCall: 'Executing OrderLookupAPI(order_id="8492") -> RefundEligibilityCheck()',
      response:
        'Hello! I reviewed order #8492. Because delivery was delayed past our 5-day guarantee, I have processed a full $89.00 refund to your original payment method. Refund confirmation #RF-9941 has been emailed to you.',
      metrics: { latency: '140ms', confidence: '99.2%', hoursSavedWeekly: 35 },
    },
    {
      id: 'crm',
      name: 'CRM Lead Qualifier',
      icon: Cpu,
      defaultPrompt: 'Qualify inbound demo request from VP of Engineering at a 200-person SaaS company.',
      description: 'Parses inbound leads, enriches via LinkedIn/Clearbit, and updates CRM.',
      toolCall: 'Calling ClearbitEnrichment(domain="techcorp.com") -> SalesforceSync()',
      response:
        'Lead Qualified (Tier A). Company size: 220 employees. ARR estimate: $25M. Assigned to Senior Enterprise AE Sarah Connor. Meeting invite auto-dispatched for tomorrow at 2:00 PM EST.',
      metrics: { latency: '190ms', confidence: '98.7%', hoursSavedWeekly: 28 },
    },
    {
      id: 'email',
      name: 'Email Triage Agent',
      icon: Zap,
      defaultPrompt: 'Inbound email: "Our API webhook is returning 500 errors on production checkout!"',
      description: 'Categorizes high-urgency emails and routes to engineers in Slack.',
      toolCall: 'Running SentimentAnalyzer() -> PagerDutyTrigger(severity="P1")',
      response:
        'Urgent P1 Incident Detected. Created JIRA Ticket #ENG-4821 and triggered PagerDuty notification to On-Call Dev Team. Drafted customer status update email for approval.',
      metrics: { latency: '110ms', confidence: '99.8%', hoursSavedWeekly: 40 },
    },
    {
      id: 'content',
      name: 'Content Repurposer',
      icon: Sparkles,
      defaultPrompt: 'Convert 45-minute webinar transcript into 5 X threads and a LinkedIn carousel.',
      description: 'Extracts core insights and formats for multi-platform distribution.',
      toolCall: 'Processing TranscriptSummarizer() -> MediaFormatter(formats=["x", "linkedin"])',
      response:
        'Generated 5 engaging X threads with key quotes and 1 PDF carousel slide deck for LinkedIn. Tone aligned with brand voice guidelines. Saved to Google Drive.',
      metrics: { latency: '310ms', confidence: '96.5%', hoursSavedWeekly: 22 },
    },
  ];

  const currentRoleObj = roles.find((r) => r.id === activeRole) || roles[0];

  const handleRunSimulation = (e) => {
    e?.preventDefault();
    setIsSimulating(true);
    setSimulationResult(null);

    setTimeout(() => {
      setIsSimulating(false);
      setSimulationResult({
        output: promptInput.trim() ? `[Custom Simulation Output]: ${promptInput} processed. ${currentRoleObj.response}` : currentRoleObj.response,
        tool: currentRoleObj.toolCall,
        latency: currentRoleObj.metrics.latency,
        confidence: currentRoleObj.metrics.confidence,
      });
    }, 900);
  };

  // ROI Math
  const totalWeeklyHoursSaved = Math.round(teamSize * weeklyHoursPerPerson * 0.75);
  const annualHoursSaved = totalWeeklyHoursSaved * 52;
  const annualDollarSavings = annualHoursSaved * hourlyRate;

  return (
    <section id="builder" className="py-20 md:py-32 bg-[#080b12] relative overflow-hidden text-white">
      {/* Background Neural Nodes Image with Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <img
          src={neuralNodes}
          alt="Neural Nodes Background"
          referrerPolicy="no-referrer"
          loading="lazy"
          width="1920"
          height="1080"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080b12] via-[#080b12]/80 to-[#080b12]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-mono font-semibold text-blue-400 uppercase tracking-widest mb-4">
            <Sliders className="w-3.5 h-3.5" />
            INTERACTIVE AGENT WORKFORCE LAB
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Test Drive Your AI Digital Workforce
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-4">
            Select an agent persona below to run live workflow simulations and calculate your team's projected annual ROI.
          </p>
        </div>

        {/* Main Grid: Left Config & Simulator, Right ROI Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Agent Simulator */}
          <div className="lg:col-span-7 bg-[#121826] border border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Agent Persona Configurator</h3>
                  <p className="text-xs text-slate-400">Powered by Gemini 1.5 Pro Neural Pipeline</p>
                </div>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Engine
              </span>
            </div>

            {/* Role Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
              {roles.map((role) => {
                const Icon = role.icon;
                const isActive = activeRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => {
                      setActiveRole(role.id);
                      setPromptInput('');
                      setSimulationResult(null);
                    }}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl text-xs font-semibold transition-all border ${
                      isActive
                        ? 'bg-blue-600 text-white border-blue-400/50 shadow-lg shadow-blue-600/30'
                        : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-1.5" />
                    <span className="text-center truncate w-full">{role.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Role Description */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 text-xs text-slate-300 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block mb-0.5">{currentRoleObj.name} Role</strong>
                {currentRoleObj.description}
              </div>
            </div>

            {/* Prompt Form */}
            <form onSubmit={handleRunSimulation} className="space-y-4 mb-6">
              <div>
                <label htmlFor="builder-prompt-textarea" className="block text-xs font-mono font-medium text-slate-300 uppercase tracking-wider mb-2">
                  Test Scenario Prompt
                </label>
                <div className="relative">
                  <textarea
                    id="builder-prompt-textarea"
                    name="builderPrompt"
                    autoComplete="off"
                    rows={3}
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    placeholder={currentRoleObj.defaultPrompt}
                    className="w-full bg-[#0a0e17] border border-white/10 rounded-xl p-3.5 text-white text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-500 transition-colors"
                  />
                  {!promptInput && (
                    <button
                      type="button"
                      onClick={() => setPromptInput(currentRoleObj.defaultPrompt)}
                      className="absolute bottom-3 right-3 text-[11px] font-mono text-blue-400 hover:underline"
                    >
                      Use Sample
                    </button>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSimulating}
                className="w-full py-3.5 px-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/25 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                {isSimulating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-blue-300" />
                    <span>Executing Agent Workflow...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Run Live Agent Simulation</span>
                  </>
                )}
              </button>
            </form>

            {/* Output Screen */}
            <div className="bg-[#0a0e17] border border-blue-500/20 rounded-2xl p-4 sm:p-5 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-2 mb-3">
                <span className="flex items-center gap-1.5 text-blue-400 font-semibold">
                  <Terminal className="w-3.5 h-3.5" />
                  Execution Logs
                </span>
                {simulationResult && (
                  <span className="text-emerald-400">
                    Latency: {simulationResult.latency} | Confidence: {simulationResult.confidence}
                  </span>
                )}
              </div>

              {isSimulating ? (
                <div className="py-6 text-center text-slate-400 space-y-2">
                  <div className="inline-block w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mb-1" />
                  <p className="text-xs font-mono text-blue-300">Evaluating context & executing tool calls...</p>
                </div>
              ) : simulationResult ? (
                <div className="space-y-3">
                  <div className="text-amber-400/90 text-[11px] bg-amber-500/10 p-2 rounded border border-amber-500/20">
                    🛠️ {simulationResult.tool}
                  </div>
                  <div className="text-slate-200 leading-relaxed bg-white/5 p-3 rounded-lg border border-white/10">
                    {simulationResult.output}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified Output
                    </span>
                    <button
                      onClick={onOpenAuditModal}
                      className="text-blue-400 hover:underline flex items-center gap-1"
                    >
                      Deploy This Agent <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center text-slate-500">
                  Click <strong className="text-slate-300">"Run Live Agent Simulation"</strong> above to test execution speeds.
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Dynamic ROI Calculator */}
          <div className="lg:col-span-5 bg-[#121826] border border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider mb-2">
                <TrendingUp className="w-4 h-4" />
                AUTOMATION CAPACITY CALCULATOR
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-2">
                Your Capacity & Savings
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mb-6">
                Adjust team metrics to see how much time and budget Fatcamel AI saves annually.
              </p>

              {/* Sliders */}
              <div className="space-y-6 mb-8">
                {/* Team Size */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-2">
                    <label htmlFor="builder-team-size">Team Size</label>
                    <span className="text-blue-400 font-mono font-bold text-sm">{teamSize} members</span>
                  </div>
                  <input
                    id="builder-team-size"
                    name="teamSize"
                    autoComplete="off"
                    type="range"
                    min="2"
                    max="100"
                    value={teamSize}
                    onChange={(e) => setTeamSize(parseInt(e.target.value))}
                    className="w-full accent-blue-500 bg-white/10 h-2 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Avg Hourly Rate */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-2">
                    <label htmlFor="builder-hourly-rate">Avg Hourly Cost ($)</label>
                    <span className="text-blue-400 font-mono font-bold text-sm">${hourlyRate}/hr</span>
                  </div>
                  <input
                    id="builder-hourly-rate"
                    name="hourlyRate"
                    autoComplete="off"
                    type="range"
                    min="20"
                    max="150"
                    step="5"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                    className="w-full accent-blue-500 bg-white/10 h-2 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Repetitive Hours Weekly */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-2">
                    <label htmlFor="builder-weekly-hours">Manual Hours/Person/Wk</label>
                    <span className="text-blue-400 font-mono font-bold text-sm">{weeklyHoursPerPerson} hrs</span>
                  </div>
                  <input
                    id="builder-weekly-hours"
                    name="weeklyHoursPerPerson"
                    autoComplete="off"
                    type="range"
                    min="4"
                    max="25"
                    value={weeklyHoursPerPerson}
                    onChange={(e) => setWeeklyHoursPerPerson(parseInt(e.target.value))}
                    className="w-full accent-blue-500 bg-white/10 h-2 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Calculated Results Display Box */}
              <div className="bg-gradient-to-br from-blue-950/80 to-indigo-950/80 border border-blue-500/40 rounded-2xl p-6 mb-6 text-center shadow-xl">
                <div className="text-xs font-mono font-semibold uppercase text-blue-300 mb-1">
                  Estimated Annual Savings
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-sans mb-3 text-emerald-400">
                  ${annualDollarSavings.toLocaleString()}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10 text-xs">
                  <div>
                    <div className="text-slate-400">Hours Saved / Yr</div>
                    <div className="font-bold text-white font-mono">{annualHoursSaved.toLocaleString()} hrs</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Capacity Recovered</div>
                    <div className="font-bold text-white font-mono">75% Reduction</div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={onOpenAuditModal}
              className="w-full py-4 px-6 font-bold text-sm text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 border border-blue-400/30 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Claim These Savings with a 45-Min Audit</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
