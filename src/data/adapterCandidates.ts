// Spec-stage adapter candidates (official upstream repos, Dec 25, 2026).
// Registry metadata only: none integrated, installed, or executed. Disabled by default;
// each requires license/security/authority review and per-matter human approval.
export interface SpecAdapterCandidate { id:string; name:string; repo:string; url:string; language:string; description:string; status:'candidate'; enabled:false }
export const specAdapterCandidates: SpecAdapterCandidate[] = [
  {
    "id": "yente",
    "name": "yente",
    "repo": "opensanctions/yente",
    "url": "https://github.com/opensanctions/yente",
    "language": "Python",
    "description": "Open-source data match-making API for FollowTheMoney entities (sanctions, people, companies, vessels); FastAPI-based.",
    "status": "candidate",
    "enabled": false
  },
  {
    "id": "pygraphistry",
    "name": "PyGraphistry",
    "repo": "graphistry/pygraphistry",
    "url": "https://github.com/graphistry/pygraphistry",
    "language": "Python",
    "description": "GPU-accelerated graph visualization and analytics library; dataframe-native graph querying.",
    "status": "candidate",
    "enabled": false
  },
  {
    "id": "intelowl",
    "name": "IntelOwl",
    "repo": "intelowlproject/IntelOwl",
    "url": "https://github.com/intelowlproject/IntelOwl",
    "language": "Python (Django)",
    "description": "Threat-intelligence management at scale; orchestrates online analyzers and malware analysis tools.",
    "status": "candidate",
    "enabled": false
  },
  {
    "id": "timesketch",
    "name": "Timesketch",
    "repo": "google/timesketch",
    "url": "https://github.com/google/timesketch",
    "language": "Python",
    "description": "Collaborative forensic timeline analysis platform.",
    "status": "candidate",
    "enabled": false
  },
  {
    "id": "floss",
    "name": "FLOSS",
    "repo": "mandiant/flare-floss",
    "url": "https://github.com/mandiant/flare-floss",
    "language": "Python",
    "description": "FLARE Obfuscated String Solver \u2014 static extraction and deobfuscation of strings from malware binaries.",
    "status": "candidate",
    "enabled": false
  },
  {
    "id": "mobsf",
    "name": "MobSF",
    "repo": "MobSF/Mobile-Security-Framework-MobSF",
    "url": "https://github.com/MobSF/Mobile-Security-Framework-MobSF",
    "language": "JavaScript / Python",
    "description": "Mobile Security Framework \u2014 automated Android/iOS/Windows static and dynamic analysis.",
    "status": "candidate",
    "enabled": false
  },
  {
    "id": "sherlock",
    "name": "Sherlock",
    "repo": "sherlock-project/sherlock",
    "url": "https://github.com/sherlock-project/sherlock",
    "language": "Python",
    "description": "Username enumeration across social networks and websites.",
    "status": "candidate",
    "enabled": false
  },
  {
    "id": "ragflow",
    "name": "RAGFlow",
    "repo": "infiniflow/ragflow",
    "url": "https://github.com/infiniflow/ragflow",
    "language": "Go / Python",
    "description": "Open-source Retrieval-Augmented Generation engine / agent-native context infrastructure.",
    "status": "candidate",
    "enabled": false
  }
];
