import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-650man/" },
  title: "年収650万円の手取りは約503.8万円・月約41.9万円【2026年・令和8年の税制で試算】",
  description:
    "年収650万円の手取りを、令和8年分の所得税の基礎控除と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約503.8万円、月約41.9万円です。基礎控除が下がる境目（年収665万5,556円）まで残り約15.5万円の位置にあることも試算で示しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収650万円の手取りは約503.8万円・月約41.9万円【2026年】",
    description: "令和8年の税制・保険料率で年収650万円の手取りを試算し、基礎控除の境目までの昇給幅も解説しています。",
  },
};

const r = calcTakeHome(6500000);
const o = calcTakeHome(6500000, true);
const raises = [6500000, 6600000, 6655000, 6656000, 6700000, 6800000].map((y) => calcTakeHome(y));
const steps = [5500000, 6000000, 6500000, 7000000].map((y) => calcTakeHome(y));

const faq = [
  {
    q: "年収650万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与がある場合は、月々の手取りはこれより少なくなります。`,
  },
  {
    q: "年収650万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、年収600万円超700万円以下の給与所得者は全体の${shareBand(6)}です。当サイトの集計では、600万円を超える人は${shareAbove(600)}、700万円を超える人は${shareAbove(700)}です。650万円ちょうどを境にした人数は公表されていません。`,
  },
  {
    q: "年収650万円の所得税の基礎控除はいくらですか？",
    a: `令和8年分・令和9年分は、合計所得金額489万円以下で104万円です（国税庁「令和8年分 年末調整のしかた」）。年収650万円の給与所得は${(r.salaryIncome / 10000).toLocaleString("ja-JP")}万円のため、104万円が適用されます。給与だけの場合、年収665万5,556円を超えると67万円に下がります。`,
  },
  {
    q: "年収650万円から昇給すると、手取りが減ることはありますか？",
    a: `当サイトの試算では、年収665万5,000円までの昇給なら手取りは増えます。665万6,000円になると基礎控除が37万円下がり、手取りは665万5,000円のときより${yen(raises[2].net - raises[3].net)}少なくなります。昇給後の年収が約665.6万〜670.1万円（昇給額で約15.6万〜20.1万円）の範囲では、665万5,000円のときより手取りが少なくなるため、昇給前後の手取りを確認することをおすすめします。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-650man/"
      annual={6500000}
      crumb="年収650万円の手取り"
      h1="年収650万円の手取りは約503.8万円・月約41.9万円【2026年】"
      lead={
        <>
          <p>
            年収650万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、
            40〜64歳で年{man(o.net)}です。手取りの割合は{pct(r.rate)}で、社会保険料{man(r.social)}・所得税{man(r.incomeTax)}・住民税{man(r.residentTax)}が差し引かれます。
          </p>
          <p className="mt-2">
            年収650万円は、令和8年分の所得税の基礎控除が104万円となる区分の上限（年収665万5,556円）まで、残り約15.5万円の位置にあります。
            昇給や転職で年収が少し上がると、基礎控除が67万円に下がる区分に入る可能性があります。
          </p>
        </>
      }
      compareHeading="年収550万〜700万円の手取り比較"
      compare={[5500000, 6000000, 6500000, 7000000]}
      compareNote={
        <p>
          年収が50万円増えるごとに、手取りは
          {steps.slice(1).map((s, i) => man(s.net - steps[i].net)).join("・")}増えます（550万→600万円から650万→700万円の順・当サイト試算）。
          650万→700万円の増え方が小さいのは、基礎控除の引下げと標準報酬月額の上昇（{yen(r.grade)}→{yen(steps[3].grade)}）が重なるためです。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-600man/", label: "年収600万円の手取り" },
        { href: "/knowledge/tedori-700man/", label: "年収700万円の手取り" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/knowledge/nenshu-600man-shokugyo/", label: "年収600万円の職業" },
        { href: "/compare/salary-up/", label: "転職エージェント各社の年収アップ実績の比較" },
      ]}
    >
      <h2>年収650万円から昇給したときの手取り</h2>
      <p>
        令和8年度税制改正により、令和8年分・令和9年分の所得税の基礎控除は、合計所得金額489万円以下で104万円、489万円超655万円以下で67万円となりました。
        給与だけの場合、合計所得金額489万円は年収665万5,556円にあたります（国税庁「令和8年分 年末調整のしかた」）。年収650万円から昇給した場合の手取りを試算すると次のとおりです。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面年収</th>
              <th className="p-3 text-right">基礎控除（所得税）</th>
              <th className="p-3 text-right">手取り（年額）</th>
              <th className="p-3 text-right rounded-tr-lg">650万円との差</th>
            </tr>
          </thead>
          <tbody>
            {raises.map((x) => (
              <tr key={x.annual} className={`border-b border-gray-100 ${x.annual === 6500000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{yen(x.annual)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.basic)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.net)}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.annual === 6500000 ? "—" : `${x.net >= r.net ? "+" : "−"}${yen(Math.abs(x.net - r.net))}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        当サイトの試算では、年収650万円から665万5,000円への昇給（+15万5,000円）で手取りは{yen(raises[2].net - r.net)}増えます。
        一方、665万6,000円では手取りが{yen(raises[3].net)}となり、665万5,000円より{yen(raises[2].net - raises[3].net)}少なくなります。
        年収680万円でも650万円との差は{yen(raises[5].net - r.net)}で、昇給額30万円に対して手取りの増加はその約{Math.round(((raises[5].net - r.net) / 300000) * 100)}%です。
        なお、国税庁の同資料では、令和10年分以後は合計所得金額132万円超2,350万円以下の基礎控除が一律62万円とされており、この境目はなくなります。
        年収アップの実績を公表している転職エージェントは
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>
    </TakeHomePage>
  );
}
