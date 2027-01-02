import { WAGE_MEDIAN, WAGE_MEDIAN_CHECKED, WAGE_MEDIAN_SOURCE, manMonthly, medianOf, type MedianAge } from "@/data/wage-median";

// 年齢別の月給の中央値（賃金構造基本統計調査 第3表）。25歳・30歳・40歳・45歳の平均年収ページで使用
export default function WageMedianSection({ age, note }: { age: MedianAge; note?: string }) {
  const x = medianOf(age);
  return (
    <>
      <h2>{age}の月給の中央値（男女別）</h2>
      <p>
        {age}の月給（所定内給与額）の中央値は<strong>{manMonthly(x.t)}</strong>で、男性は{manMonthly(x.m)}、女性は{manMonthly(x.f)}です。
        平均（{manMonthly(x.avg)}）より月{((x.avg - x.t) / 10).toFixed(2)}万円低く、平均は給与の高い人に引き上げられています。{note}
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full min-w-[560px] text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">年齢</th>
              <th className="p-3 text-right">中央値（男女計）</th>
              <th className="p-3 text-right">男性</th>
              <th className="p-3 text-right">女性</th>
              <th className="p-3 text-right rounded-tr-lg">真ん中の半数が入る範囲（男女計）</th>
            </tr>
          </thead>
          <tbody>
            {WAGE_MEDIAN.map((r) => (
              <tr key={r.age} className={`border-b border-gray-100 ${r.age === age ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3 whitespace-nowrap">{r.age}</td>
                <td className="p-3 text-right whitespace-nowrap">{manMonthly(r.t)}</td>
                <td className="p-3 text-right whitespace-nowrap">{manMonthly(r.m)}</td>
                <td className="p-3 text-right whitespace-nowrap">{manMonthly(r.f)}</td>
                <td className="p-3 text-right whitespace-nowrap">{manMonthly(r.q1)}〜{manMonthly(r.q3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-10">
        ※<a href={WAGE_MEDIAN_SOURCE.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{WAGE_MEDIAN_SOURCE.label.replace("（産業計・2027年1月2日確認）", "")}</a>
        （産業計・企業規模10人以上・{WAGE_MEDIAN_CHECKED}確認）。令和7年6月分の所定内給与額で、残業代と賞与は含みません。範囲は第1・四分位数から第3・四分位数までです。この表に年収（賞与を含む額）の中央値はありません。
      </p>
    </>
  );
}
