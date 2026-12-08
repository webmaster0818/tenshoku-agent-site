import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED } from "@/data/shokushu-r7";

const MONTHLY = 430000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
// 標準報酬月額の区分：報酬月額42.5万円以上45.5万円未満＝44万円（健康保険法 第40条）。月収43万円は区分の下の境目から0.5万円上
const below = calcTakeHome(424000 * 12); // 41万円の区分の上端
const edge = calcTakeHome(425000 * 12); // 44万円の区分の下端
const top = calcTakeHome(454000 * 12); // 44万円の区分の上端
const next = calcTakeHome(455000 * 12); // 47万円の区分の下端
const firstYear = (r.net + r.residentTax) / 12;
const table = [424000, 425000, 430000, 440000, 454000, 455000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);
// 月収42.4万円→43万円（0.6万円の昇給）で増える手取り
const gainFromBelow = r.netMonthly - below.netMonthly;
// 月収42.4万円の手取りに追いつく月収（1,000円刻みで探索）
let catchUp = 425000;
while (calcTakeHome(catchUp * 12).netMonthly < below.netMonthly) catchUp += 1000;

// 厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表：45〜49歳の所定内給与額（男女計）が42.5万円以上45.5万円未満の職種
const withAge = SHOKUSHU.filter((x) => x.a4549);
const near = withAge.filter((x) => x.a4549![0] >= 425 && x.a4549![0] < 455).sort((p, q) => q.a4549![0] - p.a4549![0]);
const over = withAge.filter((x) => x.a4549![0] >= 455).length;
const SHOKUSHU_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-43man-tedori/" },
  title: `月収43万円の手取りは${NET}【2026年・令和8年の税制で試算】42.4万円との差と45〜49歳の平均月給が近い${near.length}職種`,
  description: `額面の月収43万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}です。42.4万円から昇給した場合の手取りの差と、45〜49歳の平均月給が近い${near.length}職種を掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月収43万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月収43万円の手取りと内訳、標準報酬月額の区分の境目、45〜49歳の平均月給が近い職種を試算しています。",
  },
};

const faq = [
  {
    q: "月収43万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収43万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月収42万円台から43万円に上がると手取りはいくら増えますか？",
    a: `月収43万円は標準報酬月額44万円の区分（報酬月額42.5万円以上45.5万円未満）に入ります（健康保険法 第40条）。月収42.4万円（41万円の区分）から43万円に6,000円上がっても、社会保険料が月${yen((r.social - below.social) / 12)}増えるため、手取りの増加は月${yen(gainFromBelow)}にとどまります（当サイト試算）。42.4万円の手取りを上回るのは月収${(catchUp / 10000).toFixed(1)}万円からです。`,
  },
  {
    q: "45〜49歳で平均月給が43万円前後の職種は何ですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種別の所定内給与額（45〜49歳・男女計）が42.5万円以上45.5万円未満の職種は、${withAge.length}職種中${near.length}職種です。${near.map((x) => `${x.k}（${x.a4549![0].toFixed(1)}千円）`).join("、")}です。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-43man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収43万円の手取り"
      h1={`月収43万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月収43万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>が目安です（賞与なし・独身・東京都・協会けんぽ）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収43万円は標準報酬月額44万円の区分（42.5万円以上45.5万円未満）の<strong>下の境目から0.5万円上</strong>にあり、42万円台前半から昇給した場合は社会保険料の上がり幅が大きく、手取りはあまり増えません。
            賞与がない場合の年収は516万円です。以下の内訳・比較表は年収換算（516万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収41万〜45万円の手取り（早見表）"
      compare={[410000, 420000, 430000, 440000, 450000].map((m) => m * 12)}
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
            区分が変わる42.4万円→42.5万円と45.4万円→45.5万円で、月収が増えても手取りが減る逆転が起きています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-42man-tedori/", label: "月収42万円の手取り" },
        { href: "/knowledge/gesshu-41man-tedori/", label: "月収41万円の手取り" },
        { href: "/knowledge/gesshu-45man-tedori/", label: "月収45万円の手取り" },
        { href: "/knowledge/tedori-500man/", label: "年収500万円の手取り" },
        { href: "/knowledge/salary-45sai/", label: "45歳の平均年収" },
        { href: "/knowledge/shokugyo-nenshu-ranking/", label: "職業別の年収ランキング" },
      ]}
    >
      <h2>月収42.4万円から43万円への昇給で、手取りは月{yen(gainFromBelow)}だけ増える</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与そのものではなく「標準報酬月額」に料率を掛けて計算します（健康保険法 第40条）。
        報酬月額42.5万円以上45.5万円未満はすべて標準報酬月額44万円として扱われます。月収43万円はこの区分の下の境目（42.5万円）から0.5万円しか離れていないため、
        一つ下の区分（41万円）にいた方が少し昇給しただけで、社会保険料が3万円分の区分の差で上がります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">項目（月額）</th>
              <th className="p-3 text-right">月収42.4万円</th>
              <th className="p-3 text-right">月収42.5万円</th>
              <th className="p-3 text-right rounded-tr-lg">月収43万円</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">標準報酬月額</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(below.grade)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(edge.grade)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.grade)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">社会保険料</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(below.social / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(edge.social / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.social / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">所得税＋住民税</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((below.incomeTax + below.residentTax) / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((edge.incomeTax + edge.residentTax) / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((r.incomeTax + r.residentTax) / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">手取り</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(below.netMonthly)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(edge.netMonthly)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        当サイトの試算では、月収42.4万円から42.5万円に1,000円上がると手取りは月{yen(below.netMonthly - edge.netMonthly)}減り、43万円でも42.4万円より月{yen(gainFromBelow)}多いだけです（昇給額6,000円の{pct(gainFromBelow / 6000)}）。
        42.4万円の手取りを上回るのは月収{(catchUp / 10000).toFixed(1)}万円からです。反対に、44万円の区分の中で月収43万円から45.4万円まで上がる間は、社会保険料の増加が雇用保険料の月{yen((top.social - r.social) / 12)}だけで、手取りは月{yen(top.netMonthly - r.netMonthly)}増えます。
        45.5万円になると47万円の区分に上がり、手取りは月{yen(next.netMonthly)}と45.4万円より少なくなります。
        標準報酬月額は、原則として4月〜6月の報酬の平均で決まり、その年の9月から1年間適用されます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>：2026年11月25日確認）。
        なお、厚生年金保険料は将来の年金額の計算にも使われるため、手取りだけで損得を判断できない点にご注意ください。
      </p>

      <h2>45〜49歳の平均月給が43万円前後（42.5万〜45.4万円）の{near.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）で、45〜49歳（男女計）の値が標準報酬月額44万円の区分と同じ範囲に入る職種を並べました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種（45〜49歳）</th>
              <th className="p-3 text-right">所定内給与額</th>
              <th className="p-3 text-right">年間賞与など</th>
              <th className="p-3 text-right rounded-tr-lg">全年齢の所定内給与額</th>
            </tr>
          </thead>
          <tbody>
            {near.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a4549![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a4549![1].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.t[0].toFixed(1)}千円</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※出典：<a href={SHOKUSHU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和7年 賃金構造基本統計調査（職種）第5表（年齢階級別）</a>・
        <a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">（職種）第1表</a>（{SHOKUSHU_CHECKED}取得）。一般労働者・産業計・企業規模10人以上・男女計。年間賞与などは令和6年1年間の額。45〜49歳に該当者がいる{withAge.length}職種が対象です。
      </p>
      <p className="mb-10">
        45〜49歳で所定内給与額が45.5万円以上の職種は{withAge.length}職種中{over}職種です。技術者・情報処理・保険営業・薬剤師など、専門職と営業職が混在しています。
        同じ職種でも年齢によって月給の水準が変わるため、月収43万円が高いか低いかは年齢と職種をそろえて比べる必要があります。ただし、所定内給与額は労働者数で平均した値で、企業規模や地域によって差があります。
        転職で月収を上げたい場合の進め方は<Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link>、年収アップの実績を公表している転職エージェントは
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>

      <h3>入社1年目と2年目の手取りの違い</h3>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">時期</th>
              <th className="p-3 text-right">住民税（月額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（月額の目安）</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">入社1年目（前年の所得なし）</td>
              <td className="p-3 text-right whitespace-nowrap">0円</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(firstYear)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">2年目の6月以降（前年も月収43万円）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれるため（総務省 個人住民税）、前年に所得がない状態で月収43万円の仕事に就いた場合、2年目の6月から手取りが月{yen(firstYear - r.netMonthly)}少なくなります。
        転職の場合は前年の勤め先の所得で住民税がかかるため、この差は生じません。
      </p>
    </TakeHomePage>
  );
}
