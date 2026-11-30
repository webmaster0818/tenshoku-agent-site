import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED } from "@/data/shokushu-r7";

const MONTHLY = 420000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
// 標準報酬月額の区分：報酬月額39.5万円以上42.5万円未満＝41万円、42.5万円以上45.5万円未満＝44万円（健康保険法 第40条）
const b0 = calcTakeHome(424000 * 12);
const b1 = calcTakeHome(425000 * 12);
const recover = (() => {
  for (let m = 426000; m < 460000; m += 1000) if (calcTakeHome(m * 12).netMonthly > b0.netMonthly) return m;
  return 0;
})();
const table = [400000, 410000, 420000, 424000, 425000, 430000, 440000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);

// 厚生労働省「令和7年 賃金構造基本統計調査」（職種）第1表の所定内給与額（全年齢・男女計）が40万円以上44万円未満の職種
const near = SHOKUSHU.filter((x) => x.t[0] >= 400 && x.t[0] < 440).sort((p, q) => q.t[0] - p.t[0]);
const over42 = SHOKUSHU.filter((x) => x.t[0] >= 420).length;
const SHOKUSHU_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-42man-tedori/" },
  title: `月収42万円の手取りは${NET}【2026年・令和8年の税制で試算】42.5万円で保険料が上がる境目と平均月給が40万〜44万円の${near.length}職種`,
  description: `額面の月収42万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}です。月収42.5万円で標準報酬月額が上がる境目と、平均月給が40万〜44万円の${near.length}職種を掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月収42万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月収42万円の手取りと内訳、標準報酬月額の境目、平均月給が近い職種を試算しています。",
  },
};

const faq = [
  {
    q: "月収42万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収42万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月収42.4万円と42.5万円で手取りはどのくらい違いますか？",
    a: `報酬月額39.5万円以上42.5万円未満は標準報酬月額41万円、42.5万円以上45.5万円未満は44万円の区分です（健康保険法 第40条）。月収42.5万円は44万円の区分の下限にあたるため、月収42.4万円より社会保険料が月${yen((b1.social - b0.social) / 12)}増え、手取りが月${yen(b0.netMonthly - b1.netMonthly)}少なくなります。42.4万円の手取りを上回るのは月収${(recover / 10000).toFixed(1)}万円からです（当サイト試算）。`,
  },
  {
    q: "平均月給が42万円前後の職種は何ですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種別の所定内給与額（全年齢・男女計）が40万円以上44万円未満の職種は、144職種中${near.length}職種です。${near.map((x) => `${x.k}（${x.t[0].toFixed(1)}千円）`).join("、")}です。所定内給与額が42万円以上の職種は${over42}職種です。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-42man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収42万円の手取り"
      h1={`月収42万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月収42万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収42万円は標準報酬月額41万円の区分にあたり、42.5万円になると44万円の区分に上がって手取りが月{yen(b0.netMonthly - b1.netMonthly)}減ります。
            賞与がない場合の年収は504万円です。以下の内訳・比較表は年収換算（504万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収40万〜44万円の手取り（早見表）"
      compare={[400000, 410000, 420000, 430000, 440000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className="p-3 text-right">標準報酬月額</th>
                  <th className="p-3 text-right">社会保険料（月額）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.social / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの標準報酬月額・社会保険料・手取り月額です（当サイト試算・40歳未満・賞与なし）。
            月収42.5万円で標準報酬月額が41万円から44万円に上がります。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-40man-tedori/", label: "月収40万円の手取り" },
        { href: "/knowledge/gesshu-45man-tedori/", label: "月収45万円の手取り" },
        { href: "/knowledge/tedori-gesshu-40man/", label: "手取り40万円の額面（逆算）" },
        { href: "/knowledge/tedori-500man/", label: "年収500万円の手取り" },
        { href: "/knowledge/nenshu-500man-shokugyo/", label: "年収500万円の職業" },
        { href: "/knowledge/bonus-70man-tedori/", label: "ボーナス70万円の手取り" },
        { href: "/knowledge/shokugyo-nenshu-ranking/", label: "職業別の平均年収" },
      ]}
    >
      <h2>月収42.5万円で標準報酬月額が41万円から44万円に上がる</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与そのものではなく「標準報酬月額」に料率を掛けて計算します（健康保険法 第40条）。
        報酬月額39.5万円以上42.5万円未満は標準報酬月額41万円、42.5万円以上45.5万円未満は44万円です。月収42万円は41万円の区分の上限に近く、あと5,000円上がると44万円の区分に入ります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">項目（月額）</th>
              <th className="p-3 text-right">月収42.4万円</th>
              <th className="p-3 text-right rounded-tr-lg">月収42.5万円</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">標準報酬月額</td>
              {[b0, b1].map((x, i) => <td key={i} className="p-3 text-right whitespace-nowrap">{yen(x.grade)}</td>)}
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">社会保険料</td>
              {[b0, b1].map((x, i) => <td key={i} className="p-3 text-right whitespace-nowrap">{yen(x.social / 12)}</td>)}
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">所得税＋住民税</td>
              {[b0, b1].map((x, i) => <td key={i} className="p-3 text-right whitespace-nowrap">{yen((x.incomeTax + x.residentTax) / 12)}</td>)}
            </tr>
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">手取り</td>
              {[b0, b1].map((x, i) => <td key={i} className="p-3 text-right whitespace-nowrap">{yen(x.netMonthly)}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        月収42.5万円の手取りが月収42.4万円の手取りを上回るのは、月収{(recover / 10000).toFixed(1)}万円からです（当サイト試算）。
        標準報酬月額は、原則として4月〜6月の報酬の平均で決まり、その年の9月から1年間適用されます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>）。
        この期間の報酬には残業代や通勤手当も含まれるため、月収42万円でも4月〜6月の残業代で区分が上がることがあります。厚生年金保険料は将来の年金額の計算にも使われるため、手取りだけで損得を判断できない点にご注意ください。
      </p>

      <h2>平均月給が42万円前後（40万〜44万円）の{near.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種（小分類）別の所定内給与額（残業代・賞与を含まない月額・全年齢・男女計）から、40万円以上44万円未満の職種を抜き出しました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種</th>
              <th className="p-3 text-right">所定内給与額</th>
              <th className="p-3 text-right">年間賞与など</th>
              <th className="p-3 text-right rounded-tr-lg">平均年齢</th>
            </tr>
          </thead>
          <tbody>
            {near.map((x) => (
              <tr key={x.k} className={`border-b border-gray-100 ${x.t[0] >= 420 ? "bg-teal/5" : ""}`}>
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.t[0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.t[1].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.age.toFixed(1)}歳</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※出典：<a href={SHOKUSHU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和7年 賃金構造基本統計調査（職種）第1表</a>（一般労働者・産業計・企業規模10人以上・男女計。所定内給与額は令和7年6月分、年間賞与その他特別給与額は令和6年1年間）。{SHOKUSHU_CHECKED}取得。色付きの行は所定内給与額が42万円以上の職種です。
      </p>
      <p className="mb-10">
        所定内給与額が42万円以上の職種は、144職種中{over42}職種です。表の職種はいずれも平均年齢が40歳を超えており、年間賞与などは約133万〜179万円です。
        所定内給与額には役職手当や住宅手当などの諸手当が含まれ、残業代は含まれません。求人票の月収と比べる場合は、固定残業代の有無を確認してください。
        職種ごとの平均年収は<Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の平均年収</Link>、年収アップの実績を公表している転職エージェントは<Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>
    </TakeHomePage>
  );
}
