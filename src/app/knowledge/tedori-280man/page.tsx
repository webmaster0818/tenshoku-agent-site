import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand, NTA_R7 } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-280man/" },
  title: "年収280万円の手取りは約225.0万円・月約18.7万円【2026年・令和8年の税制で試算】退職した場合の失業手当の目安も掲載",
  description:
    "年収280万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満で年約225.0万円（約80.4%）、月約18.7万円です。年収276万円で手取りが減る境目と、令和8年8月改定の基本手当日額で計算した失業手当の目安も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収280万円の手取りは約225.0万円・月約18.7万円【2026年】",
    description: "令和8年の税制・保険料率で年収280万円の手取りを試算し、手取りが減る境目と失業手当の目安を掲載しています。",
  },
};

const A = 2800000;
const r = calcTakeHome(A);
const o = calcTakeHome(A, true);
const steps = [2400000, 2600000, 2800000, 3000000].map((y) => calcTakeHome(y));
// 標準報酬月額の境目（健康保険法 第40条）：報酬月額21万円以上23万円未満 → 22万円、23万円以上25万円未満 → 24万円
const edges = [
  { label: "月給22.9万円", m: 229000 },
  { label: "月給23万円", m: 230000 },
  { label: "月給23.3万円（年収280万円）", m: 233333 },
  { label: "月給23.4万円", m: 234000 },
  { label: "月給24.9万円", m: 249000 },
  { label: "月給25万円", m: 250000 },
].map((x) => ({ ...x, r: calcTakeHome(x.m * 12) }));
const e = (m: number) => edges.find((x) => x.m === m)!.r;
// 境目の前の手取りを上回る月給（1,000円刻み）
const recover = (() => {
  for (let m = 230000; m < 260000; m += 1000) if (calcTakeHome(m * 12).net > e(229000).net) return m;
  return 0;
})();

// 雇用保険の基本手当日額（令和8年8月1日以降・60歳未満）
// 賃金日額 3,203円以上5,480円以下：80%、5,480円超13,490円以下：80%→50%で逓減、13,490円超：50%（上限あり）
const KIHON_URL = "https://www.mhlw.go.jp/content/11607000/001729233.pdf";
const DAYS_URL = "https://www.hellowork.mhlw.go.jp/insurance/insurance_benefitdays.html";
const CHECKED = "2026年12月13日";
const kihon = (wageDaily: number) => {
  const w = Math.floor(wageDaily);
  if (w <= 5480) return Math.floor(w * 0.8);
  if (w <= 13490) return Math.floor(0.8 * w - 0.3 * ((w - 5480) / (13490 - 5480)) * w);
  return Math.floor(w * 0.5);
};
const wageDaily = Math.floor(((A / 12) * 6) / 180);
const daily = kihon(wageDaily);
const benefitRows = [
  { label: "自己都合（被保険者期間1年以上10年未満）", days: 90 },
  { label: "自己都合（10年以上20年未満）", days: 120 },
  { label: "会社都合・30歳未満（1年以上5年未満）", days: 90 },
  { label: "会社都合・30歳以上35歳未満（1年以上5年未満）", days: 120 },
  { label: "会社都合・35歳以上45歳未満（1年以上5年未満）", days: 150 },
];

const faq = [
  {
    q: "年収280万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与がある給与体系では月給が下がるため、毎月の手取りはこれより少なくなります。`,
  },
  {
    q: "年収280万円から引かれる税金と社会保険料はいくらですか？",
    a: `年額で、社会保険料${yen(r.social)}（健康保険${yen(r.health)}・厚生年金${yen(r.pension)}・雇用保険${yen(r.employment)}）、所得税${yen(r.incomeTax)}、住民税${yen(r.residentTax)}です（当サイト試算・40歳未満）。差し引かれる${man(A - r.net)}のうち約${Math.round((r.social / (A - r.net)) * 100)}%が社会保険料です。`,
  },
  {
    q: "年収280万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表から当サイトで集計すると、年収200万円超300万円以下の人は${shareBand(2)}、300万円を超える人は${shareAbove(300)}です（1年を通じて勤務した給与所得者）。同調査の平均給与は${NTA_R7.average}です。この統計にはパート・アルバイトなど短時間で働く人も含まれます。`,
  },
  {
    q: "年収280万円で退職すると失業手当はいくらですか？",
    a: `賞与なし・月給約23.3万円で離職前6か月を過ごした60歳未満の人の場合、賃金日額は${yen(wageDaily)}、令和8年8月1日以降の基本手当日額は${yen(daily)}です（当サイト計算）。自己都合で被保険者期間が1年以上10年未満なら所定給付日数は90日で、合計${yen(daily * 90)}が目安です。実際の額はハローワークで決まります。`,
  },
  {
    q: "年収が上がったのに手取りが減ることはありますか？",
    a: `あります。月給22.9万円から23万円（年収276万円）に上がると、標準報酬月額が22万円から24万円に上がり、手取りは年${yen(e(229000).net - e(230000).net)}減ります（当サイト試算・40歳未満）。月給${(recover / 10000).toFixed(1)}万円で境目の前の手取りを上回ります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-280man/"
      annual={A}
      crumb="年収280万円の手取り"
      h1="年収280万円の手取りは約225.0万円・月約18.7万円【2026年】"
      lead={
        <>
          <p>
            年収280万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、
            介護保険料がかかる40〜64歳で年{man(o.net)}です。年収の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            差し引かれる{man(A - r.net)}のうち、社会保険料が{man(r.social)}、所得税が{man(r.incomeTax)}、住民税が{man(r.residentTax)}です。
            年収280万円（月給約23.3万円）は、月給23万円（年収276万円）で標準報酬月額が一段上がった直後の位置にあります。
          </p>
        </>
      }
      compareHeading="年収240万〜300万円の手取り比較"
      compare={[2400000, 2600000, 2800000, 3000000]}
      compareNote={
        <p>
          年収260万円から280万円に20万円上がると手取りは{man(steps[2].net - steps[1].net)}（約{Math.round(((steps[2].net - steps[1].net) / 200000) * 100)}%）、
          280万円から300万円では{man(steps[3].net - steps[2].net)}（約{Math.round(((steps[3].net - steps[2].net) / 200000) * 100)}%）増えます（当サイト試算）。
          どちらの区間も標準報酬月額が一段上がるため、増えた年収のうち手取りになる割合は8割を下回ります。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-250man/", label: "年収250万円の手取り" },
        { href: "/knowledge/tedori-300man/", label: "年収300万円の手取り" },
        { href: "/knowledge/tedori-320man/", label: "年収320万円の手取り" },
        { href: "/knowledge/gesshu-23man-tedori/", label: "月給23万円の手取り" },
        { href: "/knowledge/gesshu-17man-tedori/", label: "月給17万円の手取り" },
        { href: "/knowledge/hyogo-heikin-nenshu/", label: "兵庫県の平均年収" },
        { href: "/knowledge/kaisha-yamekata/", label: "会社の辞め方と退職後の手続き" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/compare/salary-up/", label: "転職エージェント各社の年収アップ実績の比較" },
      ]}
    >
      <h2>年収276万円（月給23万円）の境目で手取りが減る</h2>
      <p>
        健康保険と厚生年金の保険料は、報酬月額を区切った標準報酬月額に料率を掛けて決まります（
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
        報酬月額21万円以上23万円未満は22万円、23万円以上25万円未満は24万円、25万円以上27万円未満は26万円で、この範囲は2万円刻みです。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面月給（年収）</th>
              <th className="p-3 text-right">標準報酬月額</th>
              <th className="p-3 text-right">健康保険＋厚生年金（月額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（年額）</th>
            </tr>
          </thead>
          <tbody>
            {edges.map((x) => (
              <tr key={x.m} className={`border-b border-gray-100 ${x.m === 233333 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">
                  {x.label}
                  <span className="block text-xs text-text-muted">年収{yen(x.m * 12)}</span>
                </td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.grade)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen((x.r.health + x.r.pension) / 12)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト試算（東京都・協会けんぽ・独身・40歳未満・賞与なし）。健康保険料には子ども・子育て支援金を含みます。賞与がある場合、標準報酬月額は賞与を除いた月給で決まるため、境目の年収は変わります。
      </p>
      <p className="mb-10">
        月給22.9万円から23万円に上がると、健康保険と厚生年金の保険料が月{yen((e(230000).health + e(230000).pension - e(229000).health - e(229000).pension) / 12)}増え、手取りは年{yen(e(229000).net - e(230000).net)}減ります。
        境目の前の手取りを上回るのは月給{(recover / 10000).toFixed(1)}万円（年収{yen(recover * 12)}）からです（当サイト試算・1,000円刻みで計算）。
        年収280万円（月給約23.3万円）の手取り{yen(r.net)}は、月給22.9万円の{yen(e(229000).net)}を上回っています。
        月給25万円（年収300万円）でも標準報酬月額が26万円に上がり、月給24.9万円より手取りが年{yen(e(249000).net - e(250000).net)}少なくなります。
      </p>

      <h2>年収280万円で退職した場合の失業手当（基本手当）の目安</h2>
      <p>
        雇用保険の基本手当日額は、離職前6か月の賃金（賞与を除く）の合計を180で割った「賃金日額」に、賃金が低いほど高くなる給付率（60歳未満は80〜50%）を掛けて決まります（
        <a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">ハローワークインターネットサービス 基本手当について</a>）。
        厚生労働省は令和8年8月1日から金額を改定し、60歳未満では賃金日額5,480円以下が80%、5,480円超13,490円以下が80%から50%へ逓減する区分になりました（
        <a href={KIHON_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「雇用保険の基本手当日額の変更」令和8年7月31日</a>・別添2）。
      </p>
      <p className="mt-2">
        年収280万円を賞与なしの月給約23.3万円で受け取っていた場合、賃金日額は{yen(wageDaily)}で逓減の区分に入り、基本手当日額は{yen(daily)}（賃金日額の約{Math.round((daily / wageDaily) * 100)}%）です（当サイト計算）。
        同じ資料にある計算例（賃金日額6,000円→4,683円、9,000円→6,013円）を、当サイトの計算式で再現できることを確認しています。
      </p>
      <div className="overflow-x-auto mb-4 mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">離職理由・年齢・被保険者期間</th>
              <th className="p-3 text-right">所定給付日数</th>
              <th className="p-3 text-right rounded-tr-lg">基本手当の総額（目安）</th>
            </tr>
          </thead>
          <tbody>
            {benefitRows.map((b) => (
              <tr key={b.label} className="border-b border-gray-100">
                <td className="p-3">{b.label}</td>
                <td className="p-3 text-right whitespace-nowrap">{b.days}日</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(daily * b.days)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※基本手当日額{yen(daily)}×所定給付日数で当サイト計算（60歳未満・賞与なし・離職前6か月の月給が一定の場合）。所定給付日数は
        <a href={DAYS_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">ハローワークインターネットサービス 基本手当の所定給付日数</a>
        による（自己都合は「1及び3以外の離職者」、会社都合は「特定受給資格者」の区分）。{CHECKED}確認。
      </p>
      <p className="mb-10">
        月給約23.3万円に対し、基本手当を30日分受け取った額は{yen(daily * 30)}で、在職中の手取り（月{yen(r.netMonthly)}）の約{Math.round(((daily * 30) / r.netMonthly) * 100)}%です。
        自己都合で退職した場合は、待期7日のあとに原則1か月の給付制限があります。退職前に次の職場を決めておくか、退職後の生活費を見積もっておくと安心です。
        退職から再就職までの手続きは<Link href="/knowledge/kaisha-yamekata/" className="text-teal font-bold hover:underline">会社の辞め方</Link>、
        年収を上げる転職の進め方は<Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>
    </TakeHomePage>
  );
}
