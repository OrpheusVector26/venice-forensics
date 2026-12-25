// Run: npx tsc server/preflight/gate.ts --module nodenext --target es2022 --outDir /tmp/pf && node server/preflight/gate.test.mjs
import { preflight, recordHash, revalidate, filterResponse, canonical, sha256 } from "/tmp/pf/gate.cjs";
let pass=0, fail=0; const t=(n,c)=>{c?pass++:fail++; console.log(c?"PASS":"FAIL",n)};
const base={matter_id:"M1",status:"active",verified_by:"op",authority_basis:"review",purpose_code:"p1",
 allowed_source_classes:["public-court-record"],field_allowlist:["title","date"],
 destination_allowlist:["records.example.gov"],retention_deadline_utc:"2027-01-01T00:00:00Z",
 legal_hold_status:"inactive",version:1,subject_scope:{bulk_collection:false,person_search:false,sensitive_personal_data:"not-authorized"}};
const auth={...base,record_hash:recordHash(base)};
const req={matter_id:"M1",purpose_code:"p1",purpose_statement:"x",source_class:"public-court-record",
 destination:"Records.Example.GOV.",requested_fields:["title"],requested_retention_deadline_utc:"2026-12-31T00:00:00Z"};
const now=new Date("2026-12-25T00:00:00Z");
t("C8 exact allow", preflight(auth,req,now,"head1").allow===true);
t("C1 missing record deny", !preflight(null,req,now,"h").allow);
t("C1 tamper deny", !preflight({...auth,matter_id:"M2"},req,now,"h").allow);
t("C4 empty field allowlist deny", (()=>{const b={...base,field_allowlist:[]};return !preflight({...b,record_hash:recordHash(b)},req,now,"h").allow})());
t("C4 empty dest allowlist deny", (()=>{const b={...base,destination_allowlist:[]};return !preflight({...b,record_hash:recordHash(b)},req,now,"h").allow})());
t("C2 broader field deny whole", !preflight(auth,{...req,requested_fields:["title","ssn"]},now,"h").allow);
t("C2 destination bypass deny", !preflight(auth,{...req,destination:"evil-records.example.gov"},now,"h").allow);
t("C3 person search deny", !preflight(auth,{...req,person_search:true},now,"h").allow);
t("C3 bulk deny", !preflight(auth,{...req,collection_mode:"bulk"},now,"h").allow);
t("C2 purpose incomparable deny", !preflight(auth,{...req,purpose_code:"p2"},now,"h").allow);
t("C2 retention broader deny", !preflight(auth,{...req,requested_retention_deadline_utc:"2028-01-01T00:00:00Z"},now,"h").allow);
t("C6 TOCTOU head change abort", (()=>{const d=preflight(auth,req,now,"head1");return d.allow && !revalidate(d.token,auth,"head2")})());
t("C10 response filtering", (()=>{const f=filterResponse(auth,{title:"a",ssn:"x"});return f.kept.title==="a"&&f.stripped.includes("ssn")})());
t("canonical vector", sha256(canonical({b:1,a:2}))===sha256('{"a":2,"b":1}'));
console.log(`${pass} passed, ${fail} failed`); process.exit(fail?1:0);
