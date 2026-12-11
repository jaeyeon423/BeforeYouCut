import { ShieldCheck, Lock } from "lucide-react";
import { MIN_FACT_SAMPLE_COUNT, type DesignerFactReport } from "@/types/hair";

interface FactMetricRow {
  label: string;
  helper: string;
  valuePct: number;
  tone: "green" | "terra" | "indigo";
}

const BAR_COLORS: Record<FactMetricRow["tone"], string> = {
  green: "bg-[#1D6F52]",
  terra: "bg-[#C85A32]",
  indigo: "bg-[#3949AB]",
};

export function FactReportCard({
  report,
  compact = false,
}: {
  report: DesignerFactReport;
  compact?: boolean;
}) {
  const isReady = report.sampleCount >= MIN_FACT_SAMPLE_COUNT;

  if (!isReady) {
    if (compact) {
      return (
        <div className="flex items-center gap-1.5 rounded-lg border border-[#ECE9E2] bg-[#FAF9F6] px-2.5 py-1.5 text-[11px] text-[#63605A]">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#969188]" />
          <span className="tabular-nums">
            팩트 리포트 집계 중 ({report.sampleCount}/{MIN_FACT_SAMPLE_COUNT}건) ·
            별점 없음
          </span>
        </div>
      );
    }

    return (
      <section className="rounded-2xl border border-[#ECE9E2] bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-[#969188]" />
            <h2 className="text-sm font-semibold text-[#1C1B19]">
              별점 없는 팩트 % 리포트
            </h2>
          </div>
          <span className="rounded-full bg-[#F3F1EC] px-2.5 py-0.5 text-[11px] font-medium text-[#63605A] tabular-nums">
            집계 중 ({report.sampleCount}/{MIN_FACT_SAMPLE_COUNT}건)
          </span>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-[#63605A]">
          리뷰 작성자의 익명성과 데이터 객관성을 보호하기 위해{" "}
          <strong className="font-semibold text-[#1C1B19]">
            실제 시술 리포트 {MIN_FACT_SAMPLE_COUNT}건 이상
          </strong>{" "}
          누적될 때까지 수치를 비공개(블라인드) 처리합니다.
        </p>
      </section>
    );
  }

  if (compact) {
    return (
      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] p-2">
        <div>
          <p className="text-[10px] text-[#969188]">손질 재현성</p>
          <p className="text-xs font-bold text-[#1D6F52] tabular-nums">
            {report.reproducibilityPct}%
          </p>
        </div>
        <div>
          <p className="text-[10px] text-[#969188]">가격 투명성</p>
          <p className="text-xs font-bold text-[#1C1B19] tabular-nums">
            {report.priceTransparencyPct}%
          </p>
        </div>
        <div>
          <p className="text-[10px] text-[#969188]">재방문 단골</p>
          <p className="text-xs font-bold text-[#C85A32] tabular-nums">
            {report.revisitRatePct}%
          </p>
        </div>
      </div>
    );
  }

  const metrics: FactMetricRow[] = [
    {
      label: "일상 손질 재현성",
      helper: "집에서 핸드드라이만 했을 때 시술 직후와 비슷한 정도",
      valuePct: report.reproducibilityPct,
      tone: "green",
    },
    {
      label: "가격 투명성",
      helper: "사전 안내 견적과 현장 결제 금액이 일치한 비율",
      valuePct: report.priceTransparencyPct,
      tone: "green",
    },
    {
      label: "꼼꼼·상담형 성향",
      helper: `나머지 ${100 - report.consultativeStylePct}%는 빠르고 간결한 시술 선호 응답`,
      valuePct: report.consultativeStylePct,
      tone: "indigo",
    },
    {
      label: "재방문 단골 비율",
      helper: "2회 이상 같은 디자이너를 다시 찾은 비율",
      valuePct: report.revisitRatePct,
      tone: "terra",
    },
  ];

  return (
    <section className="rounded-2xl border border-[#ECE9E2] bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-[#1D6F52]" />
          <h2 className="text-sm font-semibold text-[#1C1B19]">
            별점 없는 팩트 % 리포트
          </h2>
        </div>
        <span className="rounded-full bg-[#EBF6F1] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D6F52] tabular-nums">
          누적 {report.sampleCount}건
        </span>
      </div>

      <div className="mt-3.5 space-y-3">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-medium text-[#1C1B19]">{metric.label}</span>
              <span className="font-bold text-[#1C1B19] tabular-nums">
                {metric.valuePct}%
              </span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#F3F1EC]">
              <div
                className={`h-full rounded-full ${BAR_COLORS[metric.tone]}`}
                style={{ width: `${metric.valuePct}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-[#969188]">{metric.helper}</p>
          </div>
        ))}
      </div>

      <p className="mt-3.5 border-t border-[#ECE9E2] pt-2.5 text-[11px] text-[#969188]">
        비포유컷은 리뷰 이벤트성 5점 별점을 받지 않으며, 모든 팩트 지표는 임의로
        수정하거나 삭제할 수 없습니다.
      </p>
    </section>
  );
}
