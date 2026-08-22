import { ComplianceStatus } from "@/lib/types";

export default function ComplianceBadge({ status }: { status: ComplianceStatus }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 border rounded-sm px-2.5 py-1.5 text-xs ${
        status.eligible ? "border-verified/40 bg-verified/5" : "border-line bg-white"
      }`}
    >
      <div className="flex items-center gap-1.5">
        <span
          className={`h-1.5 w-1.5 rounded-full ${status.eligible ? "bg-verified" : "bg-muted"}`}
          aria-hidden
        />
        <span className="font-600">{status.country}</span>
        <span className="text-muted font-mono">· {status.rule}</span>
      </div>
      <span className={`font-mono tabular ${status.eligible ? "text-verified" : "text-muted"}`}>
        {status.eligibleDate}
      </span>
    </div>
  );
}
