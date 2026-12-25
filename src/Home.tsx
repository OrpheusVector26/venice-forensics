import {
  Activity,
  AlertTriangle,
  Archive,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpenCheck,
  Box,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Code2,
  Database,
  FileArchive,
  FileCheck2,
  FileSearch,
  Fingerprint,
  FolderKanban,
  GitBranch,
  Globe2,
  Hash,
  History,
  KeyRound,
  Layers3,
  Link2,
  LockKeyhole,
  Menu,
  MoreHorizontal,
  Network,
  PanelLeft,
  Plus,
  Radar,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
  TimerReset,
  UploadCloud,
  UserRound,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

type TabKey = "overview" | "evidence" | "analysis" | "review";
type NoticeTone = "amber" | "green" | "red" | "blue";

const matters = [
  {
    id: "HV-24017",
    slug: "harborview-housing-review",
    name: "Harborview Housing Review",
    type: "Housing / HUD-fraud",
    purpose: "Public-record discrepancy research",
    status: "Active review",
    classification: "C2 · Controlled",
    updated: "12 min ago",
    artifacts: 18,
    leads: 7,
    color: "amber",
  },
  {
    id: "NW-24009",
    slug: "northwind-payment-network",
    name: "Northwind Payment Network",
    type: "Fraud / AML leads",
    purpose: "Transaction relationship mapping",
    status: "Awaiting approval",
    classification: "C3 · Sensitive",
    updated: "Yesterday",
    artifacts: 42,
    leads: 12,
    color: "violet",
  },
  {
    id: "CT-23988",
    slug: "ct-farm-apk-review",
    name: "CT Farm APK Review",
    type: "Cybercrime / mobile",
    purpose: "Static mobile artifact analysis",
    status: "On hold",
    classification: "C3 · Sensitive",
    updated: "3 days ago",
    artifacts: 9,
    leads: 4,
    color: "blue",
  },
];

const evidence = [
  {
    id: "EV-018",
    title: "Harborview lease registry export",
    type: "CSV · public record",
    hash: "a8b1…9c04",
    source: "City housing register",
    state: "Original",
    review: "Custody verified",
    timestamp: "2026-12-24 16:42Z",
    color: "green",
  },
  {
    id: "EV-017",
    title: "Property ownership snapshot",
    type: "PDF · public record",
    hash: "11fc…d72e",
    source: "County assessor portal",
    state: "Original",
    review: "Unreviewed",
    timestamp: "2026-12-24 16:31Z",
    color: "amber",
  },
  {
    id: "AN-006",
    title: "Candidate entity match set",
    type: "JSON · derived output",
    hash: "7d20…4a91",
    source: "Local matcher simulation",
    state: "Derivative",
    review: "Human review needed",
    timestamp: "2026-12-24 16:55Z",
    color: "violet",
  },
  {
    id: "AN-005",
    title: "Relationship projection v2",
    type: "Graph · derived output",
    hash: "c55f…81b0",
    source: "Curated local projection",
    state: "Derivative",
    review: "Proposed annotation",
    timestamp: "2026-12-24 17:08Z",
    color: "blue",
  },
];

const leads = [
  { name: "Harborview Property Group", kind: "Organization", confidence: "0.82", source: "EV-018 / EV-017", note: "Name + registration overlap", status: "unverified_lead" },
  { name: "R. Calder Holdings", kind: "Organization", confidence: "0.74", source: "EV-017", note: "Shared address in snapshot", status: "unverified_lead" },
  { name: "Unit 4B · 98 Harborview Ave", kind: "Property", confidence: "0.68", source: "EV-018", note: "Lease/ownership mismatch", status: "unverified_lead" },
];

const adapters = [
  { name: "yente", capability: "Entity resolution / screening leads", className: "Conditional pilot", status: "Policy staged", version: "pin required", icon: Fingerprint, tone: "amber" },
  { name: "PyGraphistry", capability: "Curated graph projection + local analytics", className: "Conditional pilot", status: "Local only", version: "pin required", icon: Network, tone: "blue" },
  { name: "IntelOwl", capability: "Passive cyber-threat enrichment", className: "Conditional pilot", status: "Disclosure blocked", version: "pin required", icon: Radar, tone: "red" },
  { name: "Timesketch", capability: "Human-reviewed forensic timelines", className: "Conditional pilot", status: "Import gated", version: "pin required", icon: History, tone: "violet" },
  { name: "FLARE FLOSS", capability: "Offline malware string extraction", className: "Optional adapter", status: "No-network worker", version: "offline only", icon: Code2, tone: "green" },
  { name: "MobSF", capability: "Static mobile artifact analysis", className: "Optional adapter", status: "Static-first", version: "dynamic disabled", icon: Box, tone: "green" },
  { name: "Aleph", capability: "Search / collection patterns", className: "Research-only", status: "Not dispatchable", version: "sunset noted", icon: BookOpenCheck, tone: "slate" },
  { name: "TheHive repository", capability: "Historical case-management patterns", className: "Do-not-integrate", status: "Blocked", version: "archived", icon: LockKeyhole, tone: "red" },
];

const activity = [
  { time: "17:08Z", title: "Graph projection proposal created", detail: "AN-005 · parent EV-018, EV-017", tone: "blue", icon: GitBranch },
  { time: "16:55Z", title: "Candidate match set sealed", detail: "AN-006 · review state: unreviewed", tone: "amber", icon: Fingerprint },
  { time: "16:42Z", title: "Original artifact vaulted", detail: "EV-018 · SHA-256 recorded", tone: "green", icon: FileCheck2 },
  { time: "16:31Z", title: "Public record captured", detail: "EV-017 · source citation attached", tone: "green", icon: Globe2 },
];

function StatePill({ children, tone = "slate" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`state-pill ${tone}`}>{children}</span>;
}

function SectionLabel({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{children}</span>
      {action}
    </div>
  );
}

function Metric({ label, value, detail, icon: Icon, tone }: { label: string; value: string; detail: string; icon: React.ElementType; tone: string }) {
  return (
    <div className="metric-card">
      <div className={`metric-icon ${tone}`}><Icon size={16} /></div>
      <div>
        <div className="metric-label">{label}</div>
        <div className="metric-value">{value}</div>
        <div className="metric-detail">{detail}</div>
      </div>
    </div>
  );
}

function GraphProjection() {
  return (
    <div className="graph-card">
      <div className="graph-toolbar">
        <div>
          <div className="eyebrow">DERIVED VIEW · AN-005</div>
          <h3>Relationship projection <span className="mono">v2</span></h3>
        </div>
        <StatePill tone="blue">PROPOSED</StatePill>
      </div>
      <div className="graph-canvas" aria-label="Sample relationship graph visualization">
        <div className="graph-grid" />
        <svg viewBox="0 0 560 230" preserveAspectRatio="none" className="graph-lines" aria-hidden="true">
          <path d="M280 114 C206 60 152 52 84 64" />
          <path d="M280 114 C214 146 158 162 88 184" />
          <path d="M280 114 C356 62 414 52 482 74" />
          <path d="M280 114 C354 144 416 160 488 184" />
          <path className="dashed" d="M84 64 C190 25 382 28 482 74" />
        </svg>
        <div className="graph-node hub"><span className="node-core" /><b>Harborview<br />Property Group</b><small>org · lead</small></div>
        <div className="graph-node node-a"><span className="node-dot amber" /><b>98 Harborview Ave</b><small>property · EV-018</small></div>
        <div className="graph-node node-b"><span className="node-dot violet" /><b>R. Calder Holdings</b><small>org · EV-017</small></div>
        <div className="graph-node node-c"><span className="node-dot blue" /><b>Unit 4B</b><small>lease · EV-018</small></div>
        <div className="graph-node node-d"><span className="node-dot green" /><b>Harborview register</b><small>source · public</small></div>
      </div>
      <div className="graph-footer"><span><span className="legend-dot amber" /> 5 nodes</span><span><span className="legend-dot blue" /> 5 edges</span><span>layout: local force</span><span>parent hashes: 2</span></div>
    </div>
  );
}

function Timeline() {
  return (
    <div className="timeline-card">
      <div className="card-head">
        <div><div className="eyebrow">DERIVED VIEW · TS-004</div><h3>Forensic timeline</h3></div>
        <button className="icon-button" onClick={() => toast("Timeline search is a sample-only interaction.")}><Search size={15} /></button>
      </div>
      <div className="timeline-list">
        <div className="timeline-item"><div className="timeline-time">16:31Z</div><div className="timeline-marker green" /><div><b>Property ownership snapshot captured</b><p>EV-017 · source timestamp preserved</p></div></div>
        <div className="timeline-item"><div className="timeline-time">16:42Z</div><div className="timeline-marker green" /><div><b>Lease registry export vaulted</b><p>EV-018 · original bytes sealed</p></div></div>
        <div className="timeline-item"><div className="timeline-time">16:55Z</div><div className="timeline-marker amber" /><div><b>Candidate leads derived</b><p>AN-006 · awaiting human review</p></div></div>
        <div className="timeline-item"><div className="timeline-time">17:08Z</div><div className="timeline-marker blue" /><div><b>Graph annotation proposed</b><p>AN-005 · not a verified relationship</p></div></div>
      </div>
      <div className="timeline-foot"><StatePill tone="violet">HUMAN-REVIEWED VIEW</StatePill><span>Imported and indexed from parent hashes</span></div>
    </div>
  );
}

function ApkArtifactPanel({ onReview }: { onReview: (id: string) => void }) {
  return <div className="apk-card">
    <div className="card-head">
      <div><div className="eyebrow">STATIC ARTIFACT · EV-APK-001</div><h3>CT Farm APK analysis</h3></div>
      <StatePill tone="amber">AWAITING HUMAN REVIEW</StatePill>
    </div>
    <div className="apk-body">
      <div className="apk-summary"><div className="apk-icon"><Box size={17} /></div><div><b>com.ai.venice_v232.apk</b><p>Original bytes sealed · static extraction only · no runtime claim</p><span className="mono apk-hash">sha256: 553ed8be…da3e65c</span></div></div>
      <div className="apk-metrics"><div><span>Archive entries</span><b>1,763</b></div><div><span>DEX payloads</span><b>4</b></div><div><span>Native libraries</span><b>0</b></div><div><span>Bundle</span><b>31.1 MB</b></div></div>
      <div className="apk-observations"><div className="apk-observation"><StatePill tone="blue">OBSERVED</StatePill><span>Expo / React Native, Kotlin, AndroidX, Compose, Sentry, RevenueCat, Stripe, Branch and Google Play service indicators.</span></div><div className="apk-observation"><StatePill tone="violet">STRINGS ONLY</StatePill><span>URL/domain families include payment, attribution, error reporting, hCaptcha and app-update references; reachability and runtime use are unverified.</span></div><div className="apk-observation warning"><StatePill tone="red">REDACTED</StatePill><span>A live-looking embedded Branch key was detected in source metadata and intentionally omitted from the evidence fixture.</span></div></div>
      <div className="apk-foot"><span><AlertTriangle size={13} /> No install, launch, emulation, device control, or endpoint contact is available.</span><button className="outline-button" onClick={() => onReview("EV-APK-001")}>Open review <ArrowUpRight size={13} /></button></div>
    </div>
  </div>;
}

function AdapterRegistry({ onRequest }: { onRequest: (name: string) => void }) {
  return (
    <div className="adapter-card">
      <div className="card-head">
        <div><div className="eyebrow">BROKER POLICY · 8 CANDIDATES</div><h3>Adapter registry</h3></div>
        <button className="text-button" onClick={() => toast("Adapter catalog is read-only in this preview.")}>View policy <ArrowUpRight size={13} /></button>
      </div>
      <div className="adapter-list">
        {adapters.map((adapter) => {
          const Icon = adapter.icon;
          const disabled = adapter.status === "Blocked" || adapter.status === "Not dispatchable";
          return <div className="adapter-row" key={adapter.name}>
            <div className={`adapter-icon ${adapter.tone}`}><Icon size={16} /></div>
            <div className="adapter-main"><div className="adapter-name">{adapter.name}<span className={`adapter-class ${adapter.tone}`}>{adapter.className}</span></div><div className="adapter-capability">{adapter.capability}</div></div>
            <div className="adapter-status"><StatePill tone={adapter.tone}>{adapter.status}</StatePill><span className="mono tiny">{adapter.version}</span></div>
            <button className="adapter-action" disabled={disabled} onClick={() => onRequest(adapter.name)}>{disabled ? "Blocked" : "Review"}<ArrowUpRight size={13} /></button>
          </div>;
        })}
      </div>
    </div>
  );
}

function EvidenceTable({ onReview }: { onReview: (id: string) => void }) {
  return <div className="evidence-card">
    <div className="card-head">
      <div><div className="eyebrow">VAULT · 18 ARTIFACTS</div><h3>Evidence and derivatives</h3></div>
      <div className="card-actions"><button className="icon-button" onClick={() => toast("Filtering is limited to sample records.")}><SlidersHorizontal size={15} /></button><button className="outline-button" onClick={() => toast("Upload is disabled in the planning preview.")}><UploadCloud size={14} /> Request ingest</button></div>
    </div>
    <div className="evidence-table">
      <div className="evidence-head"><span>Artifact</span><span>Provenance</span><span>Custody</span><span>Review</span><span /></div>
      {evidence.map(item => <div className="evidence-row" key={item.id}>
        <div className="artifact-title"><div className="artifact-id">{item.id}</div><div><b>{item.title}</b><small>{item.type}</small></div></div>
        <div><div className="source-line"><Database size={13} /> {item.source}</div><div className="mono hash"><Hash size={11} />{item.hash}</div></div>
        <div><StatePill tone={item.state === "Original" ? "green" : "violet"}>{item.state.toUpperCase()}</StatePill><small>{item.timestamp}</small></div>
        <div><StatePill tone={item.color}>{item.review.toUpperCase()}</StatePill></div>
        <button className="row-more" onClick={() => onReview(item.id)}><MoreHorizontal size={17} /></button>
      </div>)}
    </div>
    <div className="table-foot"><span>Showing sample records only</span><span className="mono">vault://HV-24017/*</span><button className="text-button" onClick={() => toast("Full vault navigation will be connected to Venice-owned storage.")}>Open vault <ArrowUpRight size={13} /></button></div>
  </div>;
}

function ReviewPanel({ onClose }: { onClose: () => void }) {
  return <div className="modal-backdrop" onClick={onClose}>
    <div className="review-panel" onClick={e => e.stopPropagation()}>
      <div className="review-panel-head"><div><div className="eyebrow">SAFE ACTION · PROPOSAL ONLY</div><h2>Request human review</h2></div><button className="icon-button" onClick={onClose}><X size={17} /></button></div>
      <div className="review-callout"><ShieldCheck size={17} /><div><b>Nothing will be published or disclosed.</b><p>This preview records the requested next step locally. A Venice reviewer would verify scope, provenance, classification, and retention before any commit.</p></div></div>
      <div className="review-fields"><div><label>Target matter</label><b>HV-24017 · Harborview Housing Review</b></div><div><label>Requested action</label><b>Review derived lead / artifact provenance</b></div><div><label>Reviewer gate</label><StatePill tone="amber">APPROVAL REQUIRED</StatePill></div><div><label>Disclosure policy</label><StatePill tone="green">NONE · LOCAL ONLY</StatePill></div></div>
      <div className="review-panel-foot"><span className="mono">proposal://HV-24017/review/new</span><div><button className="outline-button" onClick={onClose}>Cancel</button><button className="primary-button" onClick={() => { toast.success("Sample review request staged — no external action taken."); onClose(); }}>Stage proposal <ClipboardCheck size={14} /></button></div></div>
    </div>
  </div>;
}

function Overview({ onReview }: { onReview: (id: string) => void }) {
  return <>
    <div className="metrics-grid"><Metric label="Custody coverage" value="100%" detail="18 / 18 artifacts hashed" icon={ShieldCheck} tone="green" /><Metric label="Review queue" value="07" detail="3 need human decision" icon={ClipboardCheck} tone="amber" /><Metric label="Derived views" value="04" detail="All linked to parent hashes" icon={GitBranch} tone="blue" /><Metric label="Retention" value="92 days" detail="Legal hold active" icon={TimerReset} tone="violet" /></div>
    <div className="notice-banner"><div className="notice-icon"><LockKeyhole size={17} /></div><div><b>Controlled matter · evidence-first posture</b><p>Original records are authoritative. Matches, graph links, timelines, and analyst notes remain derived until a human reviewer commits a cited conclusion.</p></div><StatePill tone="green">AUTHORIZED</StatePill></div>
    <div className="overview-grid">
      <div className="activity-card"><SectionLabel action={<button className="text-button" onClick={() => toast("Audit stream is read-only in the preview.")}>Audit log <ArrowUpRight size={13} /></button>}>Provenance stream</SectionLabel><div className="activity-list">{activity.map(event => { const Icon = event.icon; return <div className="activity-item" key={event.time + event.title}><div className={`activity-icon ${event.tone}`}><Icon size={14} /></div><div><b>{event.title}</b><p>{event.detail}</p></div><time>{event.time}</time></div> })}</div><div className="activity-foot"><span className="pulse-dot" /> ledger synced <span className="mono">ledger://HV-24017</span></div></div>
      <div className="queue-card"><SectionLabel action={<StatePill tone="amber">3 ACTIONS</StatePill>}>Review queue</SectionLabel><div className="queue-list"><div className="queue-item"><div className="queue-number">01</div><div><b>Confirm entity lead context</b><p>AN-006 · 3 candidates</p></div><button onClick={() => onReview("AN-006")}><ArrowUpRight size={14} /></button></div><div className="queue-item"><div className="queue-number">02</div><div><b>Review proposed graph edge</b><p>AN-005 · 2 parent artifacts</p></div><button onClick={() => onReview("AN-005")}><ArrowUpRight size={14} /></button></div><div className="queue-item"><div className="queue-number">03</div><div><b>Redaction check before packet</b><p>RP-002 · 1 field flagged</p></div><button onClick={() => onReview("RP-002")}><ArrowUpRight size={14} /></button></div></div><button className="wide-button" onClick={() => toast("Review queue route opened in preview.")}>Open review queue <ArrowUpRight size={14} /></button></div>
    </div>
    <div className="section-row"><SectionLabel>Recent evidence</SectionLabel><button className="text-button" onClick={() => onReview("vault")}>View all <ArrowUpRight size={13} /></button></div>
    <EvidenceTable onReview={onReview} />
  </>;
}

function Analysis({ onReview, matterId }: { onReview: (id: string) => void; matterId: string }) {
  return <>
    <div className="analysis-header"><div><div className="eyebrow">DERIVED ANALYSIS · ALL UNREVIEWED BY DEFAULT</div><h2>Leads, relationships, and time</h2><p>These views are navigation aids for human review. They are not identity adjudications or verified facts.</p></div><button className="outline-button" onClick={() => onReview("analysis-export")}><FileArchive size={14} /> Propose review packet</button></div>
    <div className="analysis-top"><div className="leads-card"><div className="card-head"><div><div className="eyebrow">ENTITY RESOLUTION · SIMULATED</div><h3>Candidate leads</h3></div><StatePill tone="amber">UNVERIFIED</StatePill></div>{leads.map((lead, i) => <div className="lead-row" key={lead.name}><div className="lead-rank">0{i + 1}</div><div className="lead-info"><b>{lead.name}</b><span>{lead.kind} · {lead.note}</span><small className="mono">source: {lead.source}</small></div><div className="lead-score"><strong>{lead.confidence}</strong><span>match signal</span></div><button className="row-more" onClick={() => onReview(lead.name)}><ArrowUpRight size={15} /></button></div>)}<div className="card-foot"><span>Scored output is a lead, not a finding.</span><button className="text-button" onClick={() => toast("Candidate matching is not live in this preview.")}>Method & warnings <ArrowUpRight size={13} /></button></div></div><div className="control-card"><SectionLabel>Analysis controls</SectionLabel><div className="control-row"><span><span className="control-dot green" /> Local sources only</span><StatePill tone="green">ON</StatePill></div><div className="control-row"><span><span className="control-dot red" /> Remote disclosure</span><StatePill tone="red">BLOCKED</StatePill></div><div className="control-row"><span><span className="control-dot amber" /> Human promotion</span><StatePill tone="amber">REQUIRED</StatePill></div><div className="control-row"><span><span className="control-dot blue" /> Export / sharing</span><StatePill tone="blue">PROPOSAL</StatePill></div><div className="control-note"><AlertTriangle size={14} /><span>Missing approval, license, endpoint, hash, or retention terms must fail closed.</span></div></div></div>
    <div className="analysis-grid"><GraphProjection /><Timeline /></div>
    {matterId === "CT-23988" && <ApkArtifactPanel onReview={onReview} />}
    <AdapterRegistry onRequest={onReview} />
  </>;
}

function Review({ onReview }: { onReview: (id: string) => void }) {
  return <>
    <div className="analysis-header"><div><div className="eyebrow">REPORTS · HUMAN GATE</div><h2>Review packet</h2><p>A cited, redacted, human-reviewed report is the only path to a committed conclusion.</p></div><button className="primary-button" onClick={() => onReview("report")}><ClipboardCheck size={14} /> Request reviewer</button></div>
    <div className="review-grid"><div className="packet-card"><div className="packet-cover"><div className="packet-mark"><FileCheck2 size={25} /></div><div><div className="eyebrow">DRAFT · RP-002</div><h3>Harborview review packet</h3><p>Evidence-backed summary · sample data</p></div><StatePill tone="amber">DRAFT</StatePill></div><div className="packet-stats"><div><span>Sources</span><b>04</b></div><div><span>Citations</span><b>11</b></div><div><span>Redactions</span><b>01</b></div><div><span>Approvals</span><b>0 / 2</b></div></div><div className="packet-checks"><div className="check-item done"><Check size={14} /><span>Parent hashes attached</span><b>done</b></div><div className="check-item done"><Check size={14} /><span>Classification assigned</span><b>done</b></div><div className="check-item"><Clock3 size={14} /><span>Analyst review</span><b>pending</b></div><div className="check-item"><Clock3 size={14} /><span>Supervisor approval</span><b>pending</b></div></div><div className="packet-foot"><span className="mono">sha256: 2bc9…9fd1</span><button className="outline-button" onClick={() => onReview("report-preview")}>Open draft <ArrowUpRight size={14} /></button></div></div><div className="review-side"><div className="redaction-card"><SectionLabel action={<StatePill tone="amber">1 FLAG</StatePill>}>Redaction gate</SectionLabel><div className="redaction-line"><div className="redaction-box">████████ Avenue</div><div><b>Street number withheld</b><p>Minimize before any review packet export.</p></div></div><button className="wide-button" onClick={() => toast("Redaction proposal staged — no export created.")}>Review redactions <ArrowUpRight size={14} /></button></div><div className="hold-card"><div className="hold-icon"><LockKeyhole size={16} /></div><div><div className="eyebrow">RETENTION / LEGAL HOLD</div><h3>Hold active</h3><p>Policy H-07 preserves originals, derivatives, audit events, and pending proposals through 2027-03-27.</p></div><button className="icon-button" onClick={() => toast("Legal hold details are read-only in the preview.")}><ArrowUpRight size={14} /></button></div></div></div>
  </>;
}

export default function Home() {
  const [location, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [activeNav, setActiveNav] = useState("Mission control");
  const [search, setSearch] = useState("");
  const [reviewTarget, setReviewTarget] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const selectedMatter = matters.find(m => location.includes(m.slug)) ?? matters[0];

  const filteredMatters = useMemo(() => matters.filter(m => `${m.name} ${m.type} ${m.id}`.toLowerCase().includes(search.toLowerCase())), [search]);

  const openNav = (name: string) => {
    setActiveNav(name);
    setMobileOpen(false);
    if (name === "Matters") navigate("/matters");
    else if (name === "Governance") navigate("/governance");
    else navigate("/");
  };

  return <div className="app-shell">
    <aside className={`side-rail ${mobileOpen ? "open" : ""}`}>
      <div className="brand"><div className="brand-mark"><span /><span /></div><div><strong>O/I</strong><small>INVESTIGATIONS</small></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={17} /></button></div>
      <div className="rail-section"><div className="rail-label">Workspace</div><button className={activeNav === "Mission control" ? "rail-link active" : "rail-link"} onClick={() => openNav("Mission control")}><Activity size={16} /><span>Mission control</span><span className="rail-count">3</span></button><button className={activeNav === "Matters" ? "rail-link active" : "rail-link"} onClick={() => openNav("Matters")}><FolderKanban size={16} /><span>Matters</span><span className="rail-count">3</span></button><button className={activeNav === "Evidence vault" ? "rail-link active" : "rail-link"} onClick={() => { setActiveNav("Evidence vault"); setActiveTab("evidence"); setMobileOpen(false); }}><Archive size={16} /><span>Evidence vault</span></button><button className={activeNav === "Analysis" ? "rail-link active" : "rail-link"} onClick={() => { setActiveNav("Analysis"); setActiveTab("analysis"); setMobileOpen(false); }}><BarChart3 size={16} /><span>Analysis</span><span className="rail-alert">7</span></button><button className={activeNav === "Reports" ? "rail-link active" : "rail-link"} onClick={() => { setActiveNav("Reports"); setActiveTab("review"); setMobileOpen(false); }}><FileCheck2 size={16} /><span>Reports</span></button></div>
      <div className="rail-section governance-nav"><div className="rail-label">Guardrails</div><button className={activeNav === "Governance" ? "rail-link active" : "rail-link"} onClick={() => openNav("Governance")}><ShieldCheck size={16} /><span>Governance</span></button><button className="rail-link" onClick={() => toast("Audit log is read-only in this preview.")}><History size={16} /><span>Audit log</span></button><button className="rail-link" onClick={() => toast("Integrations are policy-staged and not connected.")}><Link2 size={16} /><span>Connections</span><span className="rail-alert">!</span></button></div>
      <div className="rail-bottom"><div className="vault-status"><span className="pulse-dot" /><div><b>Vault connected</b><small>ledger synced · sample mode</small></div></div><div className="profile"><div className="avatar">BC</div><div><b>B. Chen</b><small>Investigator · C2</small></div><ChevronDown size={14} /></div></div>
    </aside>
    {mobileOpen && <div className="mobile-scrim" onClick={() => setMobileOpen(false)} />}
    <main className="main-shell">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={18} /></button><div className="breadcrumbs"><span>OSINT / FI</span><span className="crumb-slash">/</span><b>{activeNav}</b><span className="crumb-slash">/</span><b className="muted">{selectedMatter.id}</b></div><div className="topbar-actions"><div className="search-box"><Search size={15} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search matters, artifacts, hashes" /><kbd>⌘ K</kbd></div><button className="top-icon" onClick={() => toast("No new notifications in sample mode.")}><Bell size={17} /><span /></button><button className="help-button" onClick={() => toast("Safe preview — all actions are local and reversible.")}><span>?</span> Help</button></div></header>
      <div className="sample-banner"><Sparkles size={14} /><span><b>CONTROLLED PREVIEW</b> Sample records only · no repositories connected · no external disclosure</span><button onClick={() => navigate("/governance")}>Read guardrails <ArrowUpRight size={13} /></button></div>
      <section className="matter-strip"><div className="matter-ident"><div className={`matter-symbol ${selectedMatter.color}`}>{selectedMatter.id.slice(0, 2)}</div><div><div className="eyebrow">MATTER · {selectedMatter.id}</div><h1>{selectedMatter.name}</h1><p>{selectedMatter.type} <span>·</span> {selectedMatter.purpose}</p></div></div><div className="matter-meta"><div><span>Authority</span><b>Public-interest review</b></div><div><span>Classification</span><StatePill tone="amber">{selectedMatter.classification}</StatePill></div><div><span>Retention</span><b>2027-03-27</b></div><button className="matter-menu" onClick={() => toast("Matter actions are gated by Venice authorization.")}><MoreHorizontal size={18} /></button></div></section>
      <div className="workbench">
        <div className="matter-tabs"><button className={activeTab === "overview" ? "active" : ""} onClick={() => { setActiveTab("overview"); setActiveNav("Mission control"); }}>Overview</button><button className={activeTab === "evidence" ? "active" : ""} onClick={() => { setActiveTab("evidence"); setActiveNav("Evidence vault"); }}>Evidence <span>18</span></button><button className={activeTab === "analysis" ? "active" : ""} onClick={() => { setActiveTab("analysis"); setActiveNav("Analysis"); }}>Analysis <span>7</span></button><button className={activeTab === "review" ? "active" : ""} onClick={() => { setActiveTab("review"); setActiveNav("Reports"); }}>Review packet</button><div className="tab-spacer" /><button className="tab-action" onClick={() => setReviewTarget("new")}><Plus size={15} /> New proposal</button></div>
        {activeNav === "Matters" && activeTab === "overview" ? <div className="matters-view"><div className="analysis-header"><div><div className="eyebrow">WORKSPACE · 3 ACTIVE MATTERS</div><h2>Matter queue</h2><p>Every investigation starts with documented purpose, authority, classification, and retention.</p></div><button className="primary-button" onClick={() => toast("New matter creation requires Venice authorization.")}><Plus size={14} /> Request matter</button></div><div className="matter-list">{filteredMatters.map(m => <button className="matter-row" key={m.id} onClick={() => { setActiveNav("Mission control"); setActiveTab("overview"); navigate(`/matters/${m.slug}`); }}><div className={`matter-symbol small ${m.color}`}>{m.id.slice(0, 2)}</div><div className="matter-row-main"><div><b>{m.name}</b><StatePill tone={m.color}>{m.status.toUpperCase()}</StatePill></div><p>{m.type} · {m.purpose}</p></div><div className="matter-row-meta"><span>{m.artifacts} artifacts</span><span>{m.leads} leads</span><span>{m.updated}</span></div><ArrowUpRight size={16} /></button>)}</div></div> : activeTab === "overview" ? <Overview onReview={setReviewTarget} /> : activeTab === "evidence" ? <EvidenceTable onReview={setReviewTarget} /> : activeTab === "analysis" ? <Analysis onReview={setReviewTarget} matterId={selectedMatter.id} /> : <Review onReview={setReviewTarget} />}
      </div>
    </main>
    {reviewTarget && <ReviewPanel onClose={() => setReviewTarget(null)} />}
  </div>;
}
