// Runtime preflight gate — trusted dispatch boundary, NOT UI.
// Zero dependencies. Fail-closed: empty allowlist = deny all, subset-only,
// incomparable dimensions deny, no silent stripping at request time.
declare const require: any; const { createHash } = require("node:crypto");

export const canonical = (v: unknown): string => {
  if (v === null || typeof v !== "object") return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map(canonical).join(",")}]`;
  const o = v as Record<string, unknown>;
  return `{${Object.keys(o).sort().map(k => `${JSON.stringify(k)}:${canonical(o[k])}`).join(",")}}`;
};
export const sha256 = (s: string) => createHash("sha256").update(s, "utf8").digest("hex");
export const recordHash = (r: Record<string, unknown>) => {
  const { record_hash, ...rest } = r; return sha256(canonical(rest));
};
const normHost = (h: string) => h.trim().toLowerCase().replace(/\.$/, "");

export interface Authority { [k: string]: unknown; matter_id: string; status: string;
  verified_by?: string; authority_basis?: string; purpose_code: string;
  allowed_source_classes: string[]; field_allowlist: string[];
  destination_allowlist: string[]; retention_deadline_utc: string;
  legal_hold_status?: string; record_hash: string; version: number;
  subject_scope: { bulk_collection?: boolean; person_search?: boolean; sensitive_personal_data?: string }; }
export interface Request { matter_id: string; purpose_code: string; purpose_statement?: string;
  source_class: string; destination: string; requested_fields: string[];
  collection_mode?: string; person_search?: boolean; sensitive?: boolean;
  requested_retention_deadline_utc: string; }
export type Decision = { allow: true; token: string } | { allow: false; reason: string };

export function preflight(a: Authority | null, r: Request, nowUtc: Date, ledgerHead: string): Decision {
  const deny = (reason: string): Decision => ({ allow: false, reason });
  if (!a) return deny("missing_authority_record");
  if (a.status !== "active") return deny("authority_not_active");
  if (!a.verified_by || !a.authority_basis) return deny("unverified_authority");
  if (recordHash(a as unknown as Record<string, unknown>) !== a.record_hash) return deny("record_hash_mismatch");
  if (a.matter_id !== r.matter_id) return deny("matter_mismatch");
  if (a.purpose_code !== r.purpose_code) return deny("purpose_incomparable");
  if (!r.purpose_statement) return deny("missing_purpose_statement");
  if (!a.allowed_source_classes.length || !a.allowed_source_classes.includes(r.source_class)) return deny("source_class_denied");
  if (!a.field_allowlist.length || r.requested_fields.some(f => !a.field_allowlist.includes(f))) return deny("field_denied");
  const dest = normHost(r.destination);
  if (!a.destination_allowlist.length || !a.destination_allowlist.map(normHost).includes(dest)) return deny("destination_denied");
  if (r.collection_mode === "bulk" && !a.subject_scope.bulk_collection) return deny("bulk_not_authorized");
  if (r.person_search && !a.subject_scope.person_search) return deny("person_search_not_authorized");
  if (r.sensitive && a.subject_scope.sensitive_personal_data !== "authorized") return deny("sensitive_not_authorized");
  if (r.requested_retention_deadline_utc > a.retention_deadline_utc) return deny("retention_broader");
  if (nowUtc.toISOString() > a.retention_deadline_utc && a.legal_hold_status !== "active") return deny("retention_expired");
  return { allow: true, token: sha256(canonical({ h: a.record_hash, v: a.version, head: ledgerHead })) };
}
export function revalidate(token: string, a: Authority, ledgerHead: string): boolean {
  return token === sha256(canonical({ h: a.record_hash, v: a.version, head: ledgerHead }));
}
export function filterResponse(a: Authority, resp: Record<string, unknown>) {
  const kept: Record<string, unknown> = {}; const stripped: string[] = [];
  for (const [k, v] of Object.entries(resp)) a.field_allowlist.includes(k) ? kept[k] = v : stripped.push(k);
  return { kept, stripped };
}
