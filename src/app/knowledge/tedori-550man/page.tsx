import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-550man/" },
  title: "年収550万円の手取りは約428.5万円・月約35.7万円【2026年・令和8年の税制で試算】年収546万円で手取りが逆転",
  description:
    "年収550万円の手取りを令和8年分の税制と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約428.5万円、月約35.7万円です。年収546万円で社会保険料の区分が上がり、550万円の手取りが545万9,988円より少なくなる点も試算で示しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収550万円の手取りは約428.5万円・月約35.7万円【2026年】",
    description: "令和8年の税制・保険料率で年収550万円の手取りを試算し、年収546万円の境目で手取りが逆転する仕組みも解説しています。",
  },
};

const r = calcTakeHome(5500000);
const o = calcTakeHome(5500000, true);
const below = calcTakeHome(5459988);
const edge = calcTakeHome(5460000);
const rows = [5400000, 5459988, 5460000, 5500000, 5509000, 5600000, 5700000, 5819988, 5820000].map((y) => calcTakeHome(y));
const steps = [5000000, 5500000, 6000000].map((y) => calcTakeHome(y));

// 令和7年 賃金構造基本統計調査（職種）第1表：年収（所定内給与額×12＋年間賞与）が540万〜560万円の職種（当サイト計算）
const nearJobs = SHOKUSHU.map((x) => ({ k: x.k, a: x.t[0] * 12 + x.t[1], w: x.w }))
  .filter((x) => x.a >= 5400 && x.a < 5600)
  .sort((a, z) => z.a - a.a);

const faq = [
  {
    q: "年収550万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与がある場合は、月々の手取りはこれより少なくなります。`,
  },
  {
    q: "年収550万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、年収500万円超600万円以下の給与所得者は全体の${shareBand(5)}です。当サイトの集計では、500万円を超える人は${shareAbove(500)}、600万円を超える人は${shareAbove(600)}です。550万円ちょうどを境にした人数は公表されていません。`,
  },
  {
    q: "年収550万円から引かれるものは何ですか？",
    a: `年額で社会保険料${yen(r.social)}（うち健康保険料${yen(r.health)}・厚生年金保険料${yen(r.pension)}・雇用保険料${yen(r.employment)}）、所得税${yen(r.incomeTax)}、住民税${yen(r.residentTax)}です（当サイト試算・40歳未満）。所得税の基礎控除は104万円が適用されます。`,
  },
  {
    q: "年収540万円台から550万円に上がると手取りは増えますか？",
    a: `賞与なしで月給を12等分する前提では、年収545万9,988円（月給454,999円）の手取りは${yen(below.net)}、年収550万円は${yen(r.net)}で、550万円のほうが${yen(below.net - r.net)}少なくなります（当サイト試算）。月給45万5,000円から標準報酬月額が44万円から47万円に上がるためで、年収550万9,000円以上で545万9,988円の手取りを上回ります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-550man/"
      annual={5500000}
      crumb="年収550万円の手取り"
      h1="年収550万円の手取りは約428.5万円・月約35.7万円【2026年】"
      lead={
        <>
          <p>
            年収550万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、
            40〜64歳で年{man(o.net)}です。手取りの割合は{pct(r.rate)}で、社会保険料{man(r.social)}・所得税{man(r.incomeTax)}・住民税{man(r.residentTax)}が差し引かれます。
          </p>
          <p className="mt-2">
            賞与なし（月給約45.8万円）の場合、年収550万円は社会保険料の区分が上がった直後の位置にあり、年収545万9,988円（月給454,999円）より手取りが{yen(below.net - r.net)}少なくなります（当サイト試算）。
          </p>
        </>
      }
      compareHeading="年収500万〜600万円の手取り比較"
      compare={[5000000, 5300000, 5500000, 5800000, 6000000]}
      compareNote={
        <p>
          年収500万円から550万円で手取りは{man(steps[1].net - steps[0].net)}、550万円から600万円で{man(steps[2].net - steps[1].net)}増えます（当サイト試算）。
          500万→550万円の増え方が小さいのは、この間で健康保険・厚生年金の標準報酬月額が{yen(steps[0].grade)}から{yen(r.grade)}に上がるためです。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-500man/", label: "年収500万円の手取り" },
        { href: "/knowledge/tedori-600man/", label: "年収600万円の手取り" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/knowledge/nenshu-500man-shokugyo/", label: "年収500万円の職業" },
        { href: "/knowledge/yamagata-heikin-nenshu/", label: "山形県の平均年収" },
        { href: "/compare/salary-up/", label: "転職エージェント各社の年収アップ実績の比較" },
      ]}
    >
      <h2>年収546万円の境目で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、月給を区分に当てはめた「標準報酬月額」で決まります。報酬月額42.5万円以上45.5万円未満は44万円、45.5万円以上48.5万円未満は47万円の区分です（健康保険法 第40条・
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/20200825.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構 厚生年金保険料額表</a>）。
        賞与なしで年収を12等分すると、年収546万円（月給45.5万円）が区分の境目にあたります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面年収（月給）</th>
              <th className="p-3 text-right">標準報酬月額</th>
              <th className="p-3 text-right">社会保険料（年額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（年額）</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.annual} className={`border-b border-gray-100 ${x.annual === 5500000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3 whitespace-nowrap">{yen(x.annual)}（{yen(x.monthly)}）</td>
                <td className="p-3 text-right whitespace-nowrap">{(x.grade / 10000).toLocaleString("ja-JP")}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.social)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        当サイトの試算では、年収545万9,988円から546万円への12円の増加で、社会保険料が年{yen(edge.social - below.social)}増え、手取りは{yen(below.net - edge.net)}減ります。
        年収550万円の手取り（{yen(r.net)}）が545万9,988円の手取り（{yen(below.net)}）を上回るのは年収550万9,000円からで、546万〜550.9万円は昇給しても手取りが増えない範囲です。
        同じ仕組みで、年収582万円（月給48.5万円）でも標準報酬月額が50万円に上がり、手取りが一時的に減ります。
        なお、標準報酬月額は原則として4月〜6月の報酬（残業代・通勤手当を含む）の平均で決まるため、実際の区分は年収の12等分とは異なる場合があります（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>）。
        一方、保険料が増えた分は将来の厚生年金の額や傷病手当金の計算にも反映されます。
      </p>

      <h2>平均の年収が540万〜560万円の職種（賃金構造基本統計調査）</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別集計（144職種）で、年収の目安（所定内給与額×12＋年間賞与・当サイト計算）が540万円以上560万円未満の職種は{nearJobs.length}職種です。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種</th>
              <th className="p-3 text-right">年収の目安</th>
              <th className="p-3 text-right rounded-tr-lg">集計対象の労働者数</th>
            </tr>
          </thead>
          <tbody>
            {nearJobs.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{(x.a / 10).toFixed(1)}万円</td>
                <td className="p-3 text-right whitespace-nowrap">約{(x.w * 10).toLocaleString("ja-JP")}人</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※出典：
        {SHOKUSHU_SOURCES.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "、"}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{s.label}</a>
          </span>
        ))}
        （一般労働者・産業計・企業規模10人以上・男女計）。{SHOKUSHU_CHECKED}にe-Statで取得し、当サイトで計算しています。残業代を含まないため、実際の年収はこれより高くなる場合があります。
      </p>
      <p className="mb-10">
        同じ調査の一般労働者全体（男女計）の年収の目安は、きまって支給する現金給与額（残業代を含む）370.5千円×12＋年間賞与1,009.6千円で約545.6万円となり（
        <a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421202&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">都道府県別 参考表1</a>・当サイト計算）、年収550万円はほぼ全国平均の水準です。
        一方、国税庁の民間給与実態統計調査の平均給与は487万円で、パートタイムなどを含むため賃金構造基本統計調査より低くなります。
        年収550万円前後からの年収アップを目指す場合は、転職エージェント各社が公表している<Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>も参考になります。
      </p>
    </TakeHomePage>
  );
}
