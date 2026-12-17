import { useState } from "react";
import { BrainCircuit, FileText, Sparkles, Target, UploadCloud, CheckCircle2, AlertCircle, ArrowUpRight, LoaderCircle, ShieldCheck } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Section({ title, icon: Icon, children }) {
  return <section className="rounded-2xl border border-slate-700/70 bg-panel p-5">
    <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Icon size={18} className="text-mint" />{title}</h3>
    {children}
  </section>;
}
function Tags({ items, empty }) {
  return items?.length ? <div className="flex flex-wrap gap-2">{items.map((x, i) => <span key={i} className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-sm text-slate-200">{x}</span>)}</div> : <p className="text-sm text-slate-400">{empty}</p>;
}

export default function App() {
  const [file, setFile] = useState(null);
  const [role, setRole] = useState("");
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault(); setError(""); setResult(null);
    if (!file) return setError("Choose your resume PDF first.");
    const data = new FormData(); data.append("resume", file); data.append("targetRole", role); data.append("jobDescription", jd);
    setLoading(true);
    try {
      const response = await fetch(`${API}/api/analyze`, { method: "POST", body: data });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.message || "Could not analyze resume.");
      setResult(payload.result); setSaved(payload.saved);
    } catch (err) { setError(err.message || "Something went wrong."); }
    finally { setLoading(false); }
  }

  return <div className="min-h-screen bg-ink">
    <header className="border-b border-slate-800 bg-ink/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-3"><div className="rounded-xl bg-mint/10 p-2 text-mint"><BrainCircuit size={24}/></div><div><p className="font-bold tracking-tight text-white">CareerPilot <span className="text-mint">AI</span></p><p className="text-xs text-slate-400">Resume intelligence workspace</p></div></div>
        <span className="hidden items-center gap-2 rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300 sm:flex"><span className="h-2 w-2 rounded-full bg-mint"></span> AI-powered career toolkit</span>
      </div>
    </header>

    <main className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-10 max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/10 px-3 py-1.5 text-xs font-medium text-mint"><Sparkles size={14}/> Your next opportunity starts here</div>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">Make your resume work <span className="text-mint">smarter.</span></h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">Get actionable feedback, understand your skill gaps, and practice role-specific interview questions — powered by generative AI.</p>
      </div>

      <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={submit} className="h-fit rounded-2xl border border-slate-700 bg-panel p-6 shadow-2xl shadow-black/20">
          <h2 className="mb-1 text-xl font-semibold text-white">Analyze your resume</h2>
          <p className="mb-6 text-sm text-slate-400">Upload a text-based PDF to get started.</p>
          <label className="mb-2 block text-sm font-medium text-slate-200">Resume PDF</label>
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-600 bg-slate-900/60 px-5 py-8 text-center transition hover:border-mint/70">
            <UploadCloud className="mb-3 text-mint" size={30}/>
            <span className="text-sm font-medium text-white">{file ? file.name : "Click to choose a PDF"}</span>
            <span className="mt-1 text-xs text-slate-500">PDF only · Maximum 5 MB</span>
            <input type="file" accept="application/pdf,.pdf" className="hidden" onChange={e => setFile(e.target.files?.[0] || null)}/>
          </label>
          <label className="mb-2 mt-5 block text-sm font-medium text-slate-200">Target job role <span className="text-slate-500">(optional)</span></label>
          <input value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Frontend Developer" className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-mint"/>
          <label className="mb-2 mt-5 block text-sm font-medium text-slate-200">Job description <span className="text-slate-500">(optional)</span></label>
          <textarea value={jd} onChange={e => setJd(e.target.value)} rows={5} placeholder="Paste the job description to get a more relevant match analysis..." className="w-full resize-y rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-mint"/>
          {error && <div className="mt-4 flex gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200"><AlertCircle size={18} className="shrink-0"/>{error}</div>}
          <button disabled={loading} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-mint px-5 py-3.5 font-semibold text-ink transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:opacity-60">{loading ? <><LoaderCircle className="animate-spin" size={18}/> Analyzing...</> : <><Sparkles size={18}/> Analyze with AI <ArrowUpRight size={17}/></>}</button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500"><ShieldCheck size={13}/> Your API key stays on the server. Use sample data while testing.</p>
        </form>

        <div className="space-y-5">
          {!result ? <div className="flex min-h-[460px] flex-col items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-900/40 p-8 text-center">
            <div className="mb-5 rounded-2xl border border-slate-700 bg-panel p-5 text-mint"><FileText size={34}/></div>
            <h2 className="text-xl font-semibold text-white">Your career insights will appear here</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">Upload your resume and run an analysis to see your strengths, improvement areas, skill match and interview practice plan.</p>
            <div className="mt-8 grid w-full max-w-md grid-cols-3 gap-3 text-left">
              {[["01","Resume score"],["02","Skill gaps"],["03","Interview prep"]].map(([n,t])=><div key={n} className="rounded-xl border border-slate-700 bg-panel p-3"><p className="text-xs text-mint">{n}</p><p className="mt-1 text-xs font-medium text-slate-300">{t}</p></div>)}
            </div>
          </div> : <>
            <div className="rounded-2xl border border-mint/20 bg-gradient-to-br from-mint/10 to-panel p-6">
              <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm text-mint">AI resume score · Estimated</p><p className="mt-1 text-4xl font-bold text-white">{result.score}<span className="text-lg text-slate-400">/100</span></p></div><div className="rounded-full border border-mint/30 bg-ink/50 p-3 text-mint"><Target size={26}/></div></div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-mint transition-all" style={{width:`${result.score}%`}}/></div>
              <p className="mt-4 text-sm leading-6 text-slate-300">{result.summary}</p>
              <p className="mt-3 text-xs text-slate-500">{saved ? "Analysis saved to MongoDB history." : "MongoDB history is not connected; result is shown for this session."}</p>
            </div>
            <Section title="Your strengths" icon={CheckCircle2}><Tags items={result.strengths} empty="No strengths returned."/></Section>
            <Section title="Areas to improve" icon={Target}><Tags items={result.improvements} empty="No improvement suggestions returned."/></Section>
            <Section title="Skill match" icon={CheckCircle2}><p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Matched skills</p><Tags items={result.matchedSkills}/><p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">Skills to develop</p><Tags items={result.missingSkills}/></Section>
            <Section title="Interview practice" icon={BrainCircuit}>
              <div className="space-y-4">{result.interviewQuestions?.map((q,i)=><div key={i} className="rounded-xl border border-slate-700 bg-slate-900/60 p-4"><p className="font-medium text-white">{i+1}. {q.question}</p><p className="mt-2 text-sm text-slate-400">{q.why}</p><ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">{q.sampleAnswerPoints?.map((p,j)=><li key={j}>{p}</li>)}</ul></div>)}</div>
            </Section>
            <Section title="Your action plan" icon={Sparkles}><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{result.actionPlan?.map((x,i)=><li key={i}>{x}</li>)}</ol></Section>
            <button onClick={()=>{setResult(null);setFile(null);}} className="w-full rounded-xl border border-slate-700 px-4 py-3 text-sm font-medium text-slate-300 hover:border-mint hover:text-mint">Analyze another resume</button>
          </>}
        </div>
      </div>
      <footer className="mt-14 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">CareerPilot AI · Built with React, Express, MongoDB & Gemini · AI suggestions are for guidance only.</footer>
    </main>
  </div>;
}