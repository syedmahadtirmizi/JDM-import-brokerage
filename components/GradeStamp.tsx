import { OverallGrade } from "@/lib/types";

function gradeColor(grade: OverallGrade): { border: string; text: string } {
  const num = grade === "S" ? 6 : grade === "R" ? 0 : parseFloat(grade);
  if (num >= 5) return { border: "border-verified", text: "text-verified" };
  if (num >= 4) return { border: "border-amber", text: "text-amber" };
  if (num >= 3) return { border: "border-signal", text: "text-signal" };
  return { border: "border-muted", text: "text-muted" };
}

export function GradeStamp({
  grade,
  size = "lg",
}: {
  grade: OverallGrade;
  size?: "lg" | "sm";
}) {
  const c = gradeColor(grade);
  return (
    <span
      className={`stamp ${size === "lg" ? "stamp-lg" : "stamp-sm"} ${c.border} ${c.text} bg-white`}
      aria-label={`Auction grade ${grade}`}
    >
      GRADE {grade}
    </span>
  );
}

export function SubGradeStamp({ ext, int }: { ext: string; int: string }) {
  return (
    <span className="stamp stamp-sm border-ink text-ink bg-white" aria-label={`Exterior ${ext}, interior ${int}`}>
      EXT {ext} / INT {int}
    </span>
  );
}
