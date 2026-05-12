import { Navigation } from "@/components/Navigation";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ProgressBar } from "@/components/ProgressBar";

export default function Index() {
  return (
    <div className="min-h-screen bg-bg text-text font-body selection:bg-c1/30">
      <Navigation />

      {/* HERO SECTION */}
      <section id="overview" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-[72px] text-center">
        <div className="absolute left-[-150px] top-[-160px] h-[700px] w-[700px] rounded-full bg-c1 opacity-[0.14] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[-100px] right-[-100px] h-[550px] w-[550px] rounded-full bg-c4 opacity-[0.14] blur-[130px] pointer-events-none" />
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-c5 opacity-[0.1] blur-[130px] pointer-events-none" />

        <div className="relative z-10">
          <div className="mb-8 inline-flex animate-fadeUp items-center gap-2 rounded-full border border-[rgba(255,77,109,0.28)] bg-[rgba(255,77,109,0.1)] px-4.5 py-1.5 font-mono text-[10.5px] uppercase tracking-widest text-c1">
            🤖 Meta-Agent Platform · Deep Analysis v2.0
          </div>
          <h1 className="mx-auto max-w-[920px] animate-fadeUp font-display text-[clamp(44px,7vw,90px)] font-normal leading-[1.04] tracking-tight" style={{ animationDelay: "120ms" }}>
            The <span className="bg-gradient-to-br from-c1 via-c2 to-c5 bg-clip-text italic text-transparent">Operating System</span><br />for AI Agents
          </h1>
          <p className="mx-auto mt-[22px] max-w-[540px] animate-fadeUp text-[17px] font-light leading-[1.7] tracking-wide text-text-secondary" style={{ animationDelay: "220ms" }}>
            Turn natural language SOPs into fully functional, self-improving AI agent systems — in minutes, not months.
          </p>

          <div className="mt-12 flex animate-fadeUp flex-wrap justify-center gap-10" style={{ animationDelay: "320ms" }}>
            <div className="flex flex-col items-center gap-1.5">
              <div className="font-display text-[42px] font-normal leading-none text-c1">7.9</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">Overall Score</div>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="font-display text-[42px] font-normal leading-none text-c3">10/10</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">Timing</div>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="font-display text-[42px] font-normal leading-none text-c4">20</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">Sections</div>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="font-display text-[42px] font-normal leading-none text-c5">5</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">Moat Layers</div>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="font-display text-[42px] font-normal leading-none text-c2">6</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">Use Cases</div>
            </div>
          </div>

          <div className="mt-14 flex animate-fadeUp flex-wrap justify-center gap-2" style={{ animationDelay: "420ms" }}>
            <a href="#overview" className="rounded-lg border border-c1 bg-c1 px-5 py-2 font-body text-[13px] font-semibold tracking-wide text-white transition-all duration-200">Overview</a>
            <a href="#problems" className="rounded-lg border border-border bg-white/[0.035] px-5 py-2 font-body text-[13px] font-medium tracking-wide text-muted transition-all duration-200 hover:border-white/[0.13] hover:bg-white/[0.07] hover:text-text">Problems</a>
            <a href="#usecases" className="rounded-lg border border-border bg-white/[0.035] px-5 py-2 font-body text-[13px] font-medium tracking-wide text-muted transition-all duration-200 hover:border-white/[0.13] hover:bg-white/[0.07] hover:text-text">Use Cases</a>
            <a href="#mvp" className="rounded-lg border border-border bg-white/[0.035] px-5 py-2 font-body text-[13px] font-medium tracking-wide text-muted transition-all duration-200 hover:border-white/[0.13] hover:bg-white/[0.07] hover:text-text">MVP</a>
            <a href="#moat" className="rounded-lg border border-border bg-white/[0.035] px-5 py-2 font-body text-[13px] font-medium tracking-wide text-muted transition-all duration-200 hover:border-white/[0.13] hover:bg-white/[0.07] hover:text-text">Moat</a>
            <a href="#gtm" className="rounded-lg border border-border bg-white/[0.035] px-5 py-2 font-body text-[13px] font-medium tracking-wide text-muted transition-all duration-200 hover:border-white/[0.13] hover:bg-white/[0.07] hover:text-text">GTM</a>
            <a href="#scorecard" className="rounded-lg border border-border bg-white/[0.035] px-5 py-2 font-body text-[13px] font-medium tracking-wide text-muted transition-all duration-200 hover:border-white/[0.13] hover:bg-white/[0.07] hover:text-text">Scorecard</a>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />

      {/* TRUST */}
      <section id="trust" className="py-[96px]">
        <div className="mx-auto max-w-[1180px] px-7">
          <ScrollReveal>
            <div className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-c4">🔒 Trust Framework</div>
            <h2 className="mb-12 font-display text-[clamp(32px,4.5vw,54px)] font-normal leading-[1.1] tracking-tight">The 5-Level <span className="text-c4">Trust Stack</span></h2>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mb-10 rounded-[12px] border-l-2 border-l-c4 bg-[rgba(56,189,248,0.045)] px-[22px] py-[18px] font-body text-[13.5px] leading-[1.72] text-[rgba(56,189,248,0.82)]">
              The single biggest barrier to AI agent adoption is not capability — it's trust. Users won't deploy agents they can't understand, audit, or control.
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-2.5">
            {[
              { num: "5", title: "Outcome Trust", desc: "\"The results are consistently good\" — Run history with outcome tracking, visible self-improvement metrics (\"23% better accuracy over 15 runs\").", color: "text-c3", bg: "bg-[rgba(74,222,128,0.12)]" },
              { num: "4", title: "Decision Trust", desc: "\"I understand why it did that\" — Plain-English summary after every run explaining every decision with confidence scores.", color: "text-c4", bg: "bg-[rgba(56,189,248,0.12)]" },
              { num: "3", title: "Execution Trust", desc: "\"I can see exactly what it did\" — Every step logged, step-through debugger, prompt inspector with exact LLM input.", color: "text-c5", bg: "bg-[rgba(167,139,250,0.12)]" },
              { num: "2", title: "Control Trust", desc: "\"I can stop it or override it anytime\" — Pause/Resume, Override mid-step, Kill switch, Dry run mode.", color: "text-c2", bg: "bg-[rgba(249,160,63,0.12)]" },
              { num: "1", title: "Identity Trust", desc: "\"I know what this agent is and what it's allowed to do\" — Role Cards: \"This agent can read email but cannot send without approval.\"", color: "text-c1", bg: "bg-[rgba(255,77,109,0.12)]" },
            ].map((level, i) => (
              <ScrollReveal key={i}>
                <div className="flex items-stretch overflow-hidden rounded-[11px] border border-border transition-all duration-200 hover:translate-x-[5px]">
                  <div className={`flex w-[48px] shrink-0 items-center justify-center font-display text-[22px] font-normal italic ${level.bg} ${level.color}`}>{level.num}</div>
                  <div className="flex-1 bg-card p-[15px_20px]">
                    <h4 className="mb-1 font-semibold text-[14.5px] tracking-tight">{level.title}</h4>
                    <p className="text-[13px] text-text-secondary">{level.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />

      {/* MOAT */}
      <section id="moat" className="bg-surface py-[96px]">
        <div className="mx-auto max-w-[1180px] px-7">
          <ScrollReveal>
            <div className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-c5">🏰 Competitive Moat</div>
            <h2 className="mb-12 font-display text-[clamp(32px,4.5vw,54px)] font-normal leading-[1.1] tracking-tight">4 Moats That <span className="text-c5">Compound</span></h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {[
              { type: "Moat Type 1", title: "🌀 Data Flywheel", desc: "Every workflow run generates training signal. SOP parsing, tool selection, and prompt quality improve continuously. User 10,000 gets a dramatically better product than User 1.", time: "→ Timeline to moat: ~6 months of real usage data", gradient: "from-c4 to-c5" },
              { type: "Moat Type 2", title: "🕸️ Marketplace Network Effects", desc: "Users publish templates → others adopt → publishers earn reputation. More templates = more use cases = more users. Classic two-sided marketplace flywheel.", time: "→ Timeline to moat: ~50 published templates (Month 6)", gradient: "from-c3 to-c4" },
              { type: "Moat Type 3", title: "🔒 Switching Cost", desc: "Month 1: 1 workflow = low switching cost. Month 6: 20 workflows + team collaboration + 6 months run history = very high. The platform becomes load-bearing infrastructure.", time: "→ Grows with every workflow deployed", gradient: "from-c2 to-c3" },
              { type: "Moat Type 4", title: "🏆 Brand as Default Answer", desc: "Target: \"how do I automate this workflow with AI?\" → answer is this platform. First-mover in a new category owns the mental model. Be the \"Figma of AI workflows.\"", time: "→ Content marketing + community + education", gradient: "from-c1 to-c2" },
            ].map((moat, i) => (
              <ScrollReveal key={i}>
                <div className="relative overflow-hidden rounded-[14px] border border-border bg-card p-[26px]">
                  <div className={`absolute left-0 right-0 top-0 h-[2px] rounded-t-[14px] bg-gradient-to-r ${moat.gradient}`}></div>
                  <div className="mb-3 inline-block rounded-md bg-white/[0.05] px-2.5 py-[3px] font-mono text-[10px] font-medium text-muted">{moat.type}</div>
                  <h3 className="mb-2.5 font-semibold text-[16px] tracking-tight">{moat.title}</h3>
                  <p className="text-[13.5px] leading-[1.72] text-text-secondary">{moat.desc}</p>
                  <div className="mt-3.5 font-mono text-[11.5px] text-c3">{moat.time}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-9 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    <th className="border-b border-border py-2.5 px-4 font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">Moat</th>
                    <th className="border-b border-border py-2.5 px-4 font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">Month 3</th>
                    <th className="border-b border-border py-2.5 px-4 font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">Month 6</th>
                    <th className="border-b border-border py-2.5 px-4 font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">Month 12</th>
                    <th className="border-b border-border py-2.5 px-4 font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">Month 24</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Data Flywheel", m3: { t: "Weak", c: "text-c1" }, m6: { t: "Forming", c: "text-c2" }, m12: { t: "Strong", c: "text-c3" }, m24: { t: "Very Strong", c: "text-c3" } },
                    { name: "Marketplace Network", m3: { t: "None", c: "text-muted" }, m6: { t: "Seeded", c: "text-c2" }, m12: { t: "Growing", c: "text-c2" }, m24: { t: "Self-sustaining", c: "text-c3" } },
                    { name: "Switching Cost", m3: { t: "Low", c: "text-c1" }, m6: { t: "Medium", c: "text-c2" }, m12: { t: "High", c: "text-c3" }, m24: { t: "Very High", c: "text-c3" } },
                    { name: "Brand", m3: { t: "Unknown", c: "text-muted" }, m6: { t: "Niche Known", c: "text-c2" }, m12: { t: "Category Known", c: "text-c2" }, m24: { t: "Default Answer", c: "text-c3" } },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/[0.018]">
                      <td className="border-b border-white/[0.035] py-3 px-4 text-[13.5px] font-medium">{row.name}</td>
                      <td className={`border-b border-white/[0.035] py-3 px-4 text-[13.5px] ${row.m3.c}`}>{row.m3.t}</td>
                      <td className={`border-b border-white/[0.035] py-3 px-4 text-[13.5px] ${row.m6.c}`}>{row.m6.t}</td>
                      <td className={`border-b border-white/[0.035] py-3 px-4 text-[13.5px] ${row.m12.c}`}>{row.m12.t}</td>
                      <td className={`border-b border-white/[0.035] py-3 px-4 text-[13.5px] ${row.m24.c}`}>{row.m24.t}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />

      {/* TEAM */}
      <section id="team" className="py-[96px]">
        <div className="mx-auto max-w-[1180px] px-7">
          <ScrollReveal>
            <div className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-c3">👥 Team Requirements</div>
            <h2 className="mb-12 font-display text-[clamp(32px,4.5vw,54px)] font-normal leading-[1.1] tracking-tight">Who Needs To <span className="text-c3">Build This</span></h2>
          </ScrollReveal>

          <div className="mb-7 grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "🧑‍💻", border: "border-t-c4", title: "Founder / AI Lead", desc: "SOP parser, agent design, LLM orchestration. Must have: Python, LangGraph, prompt engineering, product sense." },
              { icon: "⚙️", border: "border-t-c3", title: "Full-Stack Engineer", desc: "Frontend, backend API, execution engine. Must have: React/TypeScript, FastAPI, PostgreSQL." },
              { icon: "🔬", border: "border-t-c5", title: "ML / Reliability Engineer", desc: "Self-improvement engine, output validation, monitoring. Hire by Month 2. LLM fine-tuning, eval frameworks." },
            ].map((role, i) => (
              <ScrollReveal key={i}>
                <div className={`rounded-[14px] border border-border border-t-2 bg-card p-[26px] transition-all duration-200 hover:-translate-y-[2px] hover:border-white/[0.12] hover:bg-card-hover ${role.border}`}>
                  <span className="mb-3.5 block text-[26px]">{role.icon}</span>
                  <h3 className="mb-2 font-semibold text-[15px] tracking-tight">{role.title}</h3>
                  <p className="text-[13.5px] leading-[1.7] text-text-secondary">{role.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "🎨", title: "Product Designer", time: "Month 2", timeColor: "text-c2", desc: "DAG visualization and SOP input UX are make-or-break. The UX is the product — complexity must be hidden." },
              { icon: "☁️", title: "DevOps Engineer", time: "Month 3", timeColor: "text-c3", desc: "Containerization, scaling, reliability before enterprise customers arrive. Critical path for V2." },
              { icon: "📣", title: "GTM Lead", time: "Month 6", timeColor: "text-c4", desc: "Transition from founder-led sales to scalable outbound. Essential before Series A push." },
            ].map((role, i) => (
              <ScrollReveal key={i}>
                <div className="rounded-[14px] border border-dashed border-white/[0.08] bg-card p-[26px]">
                  <span className="mb-3.5 block text-[26px]">{role.icon}</span>
                  <h3 className="mb-2 font-semibold text-[15px] tracking-tight">{role.title} <span className={`ml-1 font-mono text-[10.5px] ${role.timeColor}`}>{role.time}</span></h3>
                  <p className="text-[13.5px] leading-[1.7] text-text-secondary">{role.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />

      {/* SCORECARD */}
      <section id="scorecard" className="bg-surface py-[96px]">
        <div className="mx-auto max-w-[1180px] px-7">
          <ScrollReveal>
            <div className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-c1">📋 Final Scorecard</div>
            <h2 className="mb-12 font-display text-[clamp(32px,4.5vw,54px)] font-normal leading-[1.1] tracking-tight">Brutal <span className="text-c1">Honest Assessment</span></h2>
          </ScrollReveal>

          <div className="flex flex-col gap-2">
            {[
              { dim: "Problem Clarity", score: 90, val: "9/10", color: "text-c3", grad: "linear-gradient(90deg,var(--c3),var(--c4))" },
              { dim: "Market Size", score: 90, val: "9/10", color: "text-c3", grad: "linear-gradient(90deg,var(--c3),var(--c4))" },
              { dim: "Timing", score: 100, val: "10/10", color: "text-c3", grad: "linear-gradient(90deg,var(--c2),var(--c3))" },
              { dim: "Technical Feasibility", score: 70, val: "7/10", color: "text-c2", grad: "linear-gradient(90deg,var(--c2),var(--c3))" },
              { dim: "Differentiation", score: 80, val: "8/10", color: "text-c4", grad: "linear-gradient(90deg,var(--c4),var(--c5))" },
              { dim: "Moat Potential", score: 80, val: "8/10", color: "text-c4", grad: "linear-gradient(90deg,var(--c4),var(--c5))" },
              { dim: "Revenue Model", score: 80, val: "8/10", color: "text-c4", grad: "linear-gradient(90deg,var(--c2),var(--c4))" },
              { dim: "GTM Clarity", score: 70, val: "7/10", color: "text-c2", grad: "linear-gradient(90deg,var(--c2),var(--c3))" },
              { dim: "Execution Risk", score: 60, val: "6/10", color: "text-c1", grad: "linear-gradient(90deg,var(--c1),var(--c2))" },
              { dim: "Team Fit", score: 70, val: "7/10", color: "text-c2", grad: "linear-gradient(90deg,var(--c2),var(--c3))" },
            ].map((s, i) => (
              <ScrollReveal key={i}>
                <div className="flex items-center gap-3.5 rounded-[11px] border border-border bg-card p-[14px_18px] transition-all duration-200 hover:border-white/[0.09]">
                  <div className="flex-1 font-medium text-[14px] tracking-tight">{s.dim}</div>
                  <ProgressBar score={s.score} gradient={s.grad} />
                  <div className={`w-[52px] text-right font-display text-[19px] font-normal italic ${s.color}`}>{s.val}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-10 rounded-[18px] border border-border bg-gradient-to-br from-[rgba(255,77,109,0.07)] to-[rgba(167,139,250,0.07)] p-12 text-center">
              <div className="bg-gradient-to-br from-c1 via-c2 to-c5 bg-clip-text font-display text-[88px] font-normal italic leading-none text-transparent">7.9</div>
              <div className="mt-2.5 font-medium text-[17px] tracking-tight text-[rgba(238,238,245,0.65)]">High-Conviction Idea · Execution-Dependent Outcome</div>
              <p className="mx-auto mt-3 max-w-[500px] text-[14px] leading-[1.7] text-text-secondary">Technically hard. Execution-heavy. But the platform that solves this owns a layer of every AI-powered business on earth.</p>
            </div>
          </ScrollReveal>

          <div className="mt-9 grid grid-cols-1 gap-[18px] md:grid-cols-3">
            <ScrollReveal>
              <div className="rounded-[12px] border-l-2 border-l-c1 bg-[rgba(255,77,109,0.045)] p-[18px_22px] font-body text-[13.5px] leading-[1.72] text-[rgba(255,130,130,0.82)]">
                <strong className="text-c1">What Could Kill It</strong><br />Shipping too slowly (OpenAI builds it first) · Poor reliability (trust lost permanently) · Building features instead of fixing the core loop
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="rounded-[12px] border-l-2 border-l-c3 bg-[rgba(74,222,128,0.045)] p-[18px_22px] font-body text-[13.5px] leading-[1.72] text-[rgba(74,222,128,0.82)]">
                <strong className="text-c3">What Makes It Unstoppable</strong><br />Data flywheel · Marketplace network effects · Enterprise contracts · Being the default answer to "how do I build an AI workflow?"
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="rounded-[12px] border-l-2 border-l-c2 bg-[rgba(249,160,63,0.045)] p-[18px_22px] font-body text-[13.5px] leading-[1.72] text-[rgba(249,160,63,0.82)]">
                <strong className="text-c2">3 Things That Determine Success</strong><br />Reliability (must work every time) · UX simplicity (non-engineer in 10 min) · Speed (this window won't stay open)
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FINAL QUOTE */}
      <section className="bg-gradient-to-b from-surface to-bg p-[96px_24px] text-center">
        <blockquote className="mx-auto max-w-[820px] font-display text-[clamp(24px,4vw,44px)] font-normal italic leading-[1.25] text-[rgba(238,238,245,0.82)]">
          "Build the thing that makes a non-engineer say: <span className="bg-gradient-to-br from-c2 to-c1 bg-clip-text italic text-transparent">'I can't believe this just worked.'</span> That moment — that reaction — is product-market fit."
        </blockquote>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border p-[56px_24px] text-center">
        <p className="font-mono text-[12px] tracking-[0.05em] text-muted">AI System Builder · Meta-Agent Platform · Deep Analysis v2.0 · 20 Sections · Built with intent</p>
      </footer>
    </div>
  );
}
