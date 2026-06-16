import Link from "next/link";
import { District } from "../fixture/data";
import { ScoreBadge, Tag } from "../ui/Indicators";

interface DistrictCardProps {
  district: District;
  rank?: number;
  compact?: boolean;
}

export function DistrictCard({ district, rank, compact = false }: DistrictCardProps) {
  const riskLevel =
    district.rentRisk >= 75 ? "high" : district.rentRisk >= 50 ? "mid" : "low";
  const riskLabel =
    riskLevel === "high" ? "리스크 높음" : riskLevel === "mid" ? "리스크 보통" : "리스크 낮음";
  const riskClass =
    riskLevel === "high"
      ? "text-red-600 bg-red-50"
      : riskLevel === "mid"
        ? "text-orange-600 bg-orange-50"
        : "text-emerald-600 bg-emerald-50";

  if (compact) {
    return (
      <Link href={`/sonnet-4/district/${district.id}`} className="block">
        <div className="p-3 border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50/30 transition-all cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {rank && (
                <span className="w-6 h-6 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {rank}
                </span>
              )}
              <div>
                <p className="font-semibold text-gray-900 text-sm">{district.name}</p>
                <p className="text-xs text-gray-500">{district.region}</p>
              </div>
            </div>
            <ScoreBadge score={district.score} size="sm" />
          </div>
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {district.tags.slice(0, 2).map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/sonnet-4/district/${district.id}`} className="block">
      <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            {rank && (
              <span className="w-8 h-8 bg-blue-600 text-white text-sm font-bold rounded-xl flex items-center justify-center">
                {rank}
              </span>
            )}
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                {district.name}
              </h3>
              <p className="text-sm text-gray-500">{district.region}</p>
            </div>
          </div>
          <ScoreBadge score={district.score} />
        </div>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{district.description}</p>

        {/* Key stats */}
        <div className="grid grid-cols-3 gap-3 mb-3">
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500">평당임대료</p>
            <p className="font-bold text-gray-900 text-sm">{district.avgRentPer3_3}만원</p>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500">월유동인구</p>
            <p className="font-bold text-gray-900 text-sm">
              {(district.monthlyFootfall / 10000).toFixed(0)}만명
            </p>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500">3년생존율</p>
            <p className="font-bold text-gray-900 text-sm">{district.survivalRate}%</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1.5 flex-wrap">
            {district.tags.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${riskClass}`}>
            {riskLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}
