interface RiskBarProps {
  label: string;
  value: number; // 0~100
  colorScheme?: "auto" | "blue" | "green" | "orange" | "red";
}

function getRiskColor(value: number) {
  if (value >= 80) return { bar: "bg-red-500", text: "text-red-600", label: "매우높음" };
  if (value >= 60) return { bar: "bg-orange-400", text: "text-orange-600", label: "높음" };
  if (value >= 40) return { bar: "bg-yellow-400", text: "text-yellow-600", label: "보통" };
  return { bar: "bg-emerald-500", text: "text-emerald-600", label: "낮음" };
}

export function RiskBar({ label, value }: RiskBarProps) {
  const { bar, text, label: riskLabel } = getRiskColor(value);
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-700">{label}</span>
        <span className={`font-semibold ${text}`}>
          {riskLabel} ({value}%)
        </span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${bar}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

interface ScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export function ScoreBadge({ score, size = "md" }: ScoreBadgeProps) {
  const color =
    score >= 75
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : score >= 60
        ? "bg-blue-50 text-blue-700 border-blue-200"
        : "bg-orange-50 text-orange-700 border-orange-200";

  const sizeClass =
    size === "lg"
      ? "text-2xl font-bold px-4 py-2"
      : size === "sm"
        ? "text-xs font-semibold px-2 py-0.5"
        : "text-sm font-semibold px-2.5 py-1";

  return (
    <span className={`rounded-lg border ${color} ${sizeClass}`}>{score}점</span>
  );
}

interface TagProps {
  label: string;
  color?: "gray" | "blue" | "green" | "orange" | "purple";
}

const tagColors = {
  gray: "bg-gray-100 text-gray-600",
  blue: "bg-blue-50 text-blue-700",
  green: "bg-emerald-50 text-emerald-700",
  orange: "bg-orange-50 text-orange-700",
  purple: "bg-purple-50 text-purple-700",
};

export function Tag({ label, color = "gray" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${tagColors[color]}`}
    >
      {label}
    </span>
  );
}
