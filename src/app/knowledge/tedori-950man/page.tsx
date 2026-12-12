import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand, marginalRate } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-950man/" },
  title: "年収950万円の手取りは約694.4万円・月約57.8万円【2026年・令和8年の税制で試算】ふるさと納税の上限の目安も掲載",
  description:
    "年収950万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満で年約694.4万円（約73.1%）、月約57.8万円です。所得税率が23%に上がる年収、年収972万円で手取りが減る境目、総務省の計算式によるふるさと納税の控除上限の目安も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収950万円の手取りは約694.4万円・月約57.8万円【2026年】",
    description: "令和8年の税制・保険料率で年収950万円の手取りを試算し、税率の区分とふるさと納税の上限の目安を掲載しています。",
  },
};

const A = 9500000;
const r = calcTakeHome(A);
const o = calcTakeHome(A, true);
const steps = [8500000, 9000000, 9500000, 10000000].map((y) => calcTakeHome(y));
// 標準報酬月額の境目（健康保険法 第40条）：報酬月額77万円以上81万円未満 → 79万円、81万円以上85.5万円未満 → 83万円
const edges = [
  { label: "月給79.1万円（年収950万円）", m: 791667 },
  { label: "月給80.9万円", m: 809000 },
  { label: "月給81万円", m: 810000 },
  { label: "月給81.1万円", m: 811000 },
].map((x) => ({ ...x, r: calcTakeHome(x.m * 12) }));
const e = (m: number) => edges.find((x) => x.m === m)!.r;
const recover = (() => {
  for (let m = 810000; m < 860000; m += 1000) if (calcTakeHome(m * 12).net > e(809000).net) return m;
  return 0;
})();
// 所得税率23%の区分（課税所得695万円以上）に入る年収（1,000円刻み・40歳未満）
const bracket23 = (() => {
  for (let a = 9000000; a < 12000000; a += 1000) if (calcTakeHome(a).taxable >= 6950000) return a;
  return 0;
})();

// ふるさと納税の控除上限の目安（総務省 ふるさと納税ポータル「税金の控除について」の式）
// 住民税の特例分が住民税所得割額の2割に達する寄附額＝所得割額×20%÷（90%−所得税の税率×1.021）＋2,000円
const FURUSATO_URL = "https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/furusato/mechanism/deduction.html";
const CHECKED = "2026年12月13日";
const furusato = (annual: number) => {
  const x = calcTakeHome(annual);
  const shotokuwari = x.residentTaxable * 0.1 - 2500; // 調整控除2,500円（人的控除差調整額5万円×5%）
  const rate = marginalRate(x.residentTaxable - 50000) / 100; // 人的控除差調整額（基礎控除分5万円）を差し引いた額で税率を判定
  return { shotokuwari, rate, limit: Math.floor((shotokuwari * 0.2) / (0.9 - rate * 1.021) + 2000) };
};
const fRows = [8000000, 9000000, 9500000, 10000000].map((a) => ({ a, ...furusato(a) }));
const f = furusato(A);

const faq = [
  {
    q: "年収950万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与がある会社では月給が低くなるため、毎月の手取りはこれより少なく、賞与月に多くなります。`,
  },
  {
    q: "年収950万円から引かれる税金と社会保険料はいくらですか？",
    a: `年額で、社会保険料${yen(r.social)}（健康保険${yen(r.health)}・厚生年金${yen(r.pension)}・雇用保険${yen(r.employment)}）、所得税${yen(r.incomeTax)}、住民税${yen(r.residentTax)}です（当サイト試算・40歳未満）。合計${man(A - r.net)}が差し引かれ、年収の${pct(1 - r.rate)}にあたります。`,
  },
  {
    q: "年収950万円の所得税の税率は何%ですか？",
    a: `当サイトの試算では、年収950万円（40歳未満・独身）の課税所得は${yen(r.taxable)}で、所得税の税率は${marginalRate(r.taxable)}%の区分です。課税所得が695万円以上になると23%の区分に入り、独身・40歳未満・賞与なしでは年収${man(bracket23).replace("約", "")}前後がその境目です（国税庁 No.2260 所得税の税率をもとに当サイト計算）。`,
  },
  {
    q: "年収950万円のふるさと納税の上限はいくらですか？",
    a: `総務省が示す控除額の計算式に当サイトの試算値を当てはめると、独身・40歳未満・ほかの控除がない場合の目安は${yen(f.limit)}です。この額までなら自己負担はおおむね2,000円です。配偶者や扶養家族がいる場合、医療費控除・住宅ローン控除などを受ける場合は上限が変わるため、正確な額はお住まいの市区町村で確認してください。`,
  },
  {
    q: "年収950万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表から当サイトで集計すると、年収900万円超1,000万円以下の人は${shareBand(9)}、900万円を超える人は${shareAbove(900)}、1,000万円を超える人は${shareAbove(1000)}です（1年を通じて勤務した給与所得者）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-950man/"
      annual={A}
      crumb="年収950万円の手取り"
      h1="年収950万円の手取りは約694.4万円・月約57.8万円【2026年】"
      lead={
        <>
          <p>
            年収950万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、
            40〜64歳で年{man(o.net)}です。年収の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            差し引かれる{man(A - r.net)}のうち、社会保険料が{man(r.social)}、所得税が{man(r.incomeTax)}、住民税が{man(r.residentTax)}です。
            所得税の税率は{marginalRate(r.taxable)}%の区分で、23%の区分に入るのは年収{man(bracket23).replace("約", "")}前後からです（独身・40歳未満・賞与なしの当サイト試算）。
          </p>
        </>
      }
      compareHeading="年収850万〜1000万円の手取り比較"
      compare={[8500000, 9000000, 9500000, 10000000]}
      compareNote={
        <p>
          年収が50万円増えるごとに、手取りは
          {steps.slice(1).map((s, i) => man(s.net - steps[i].net)).join("・")}増えます（850万→900万円から950万→1000万円の順・当サイト試算）。
          900万→950万円では、50万円のうち約{Math.round(((steps[2].net - steps[1].net) / 500000) * 100)}%が手取りになります。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-900man/", label: "年収900万円の手取り" },
        { href: "/knowledge/tedori-1000man/", label: "年収1000万円の手取り" },
        { href: "/knowledge/tedori-1100man/", label: "年収1100万円の手取り" },
        { href: "/knowledge/gesshu-80man-tedori/", label: "月収80万円の手取り" },
        { href: "/knowledge/nenshu-1000man-shokugyo/", label: "年収1000万円を超える職業" },
        { href: "/knowledge/hitachi-dai2-shinsotsu/", label: "日立製作所に第二新卒で入れるか（平均年間給与 約995万円）" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/type/high-class/", label: "ハイクラス向けの転職エージェント" },
      ]}
    >
      <h2>年収950万円の税率の区分と、23%に上がる年収</h2>
      <p>
        所得税は課税所得330万円以上695万円未満が20%、695万円以上900万円未満が23%です（
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">国税庁 No.2260 所得税の税率</a>）。
        年収950万円の課税所得は{yen(r.taxable)}で、23%の区分まで約{Math.round((6950000 - r.taxable) / 10000)}万円の余地があります。
        独身・40歳未満・賞与なしの前提では、課税所得が695万円に達するのは年収{yen(bracket23)}です（当サイト試算・1,000円刻み）。
      </p>
      <p className="mt-2 mb-4">
        23%の区分に入っても、税率が上がるのは695万円を超えた部分だけです。年収950万円から1000万円に上がった場合の手取りの増加は{man(steps[3].net - steps[2].net)}で、増えた50万円の約{Math.round(((steps[3].net - steps[2].net) / 500000) * 100)}%です。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面月給（年収）</th>
              <th className="p-3 text-right">標準報酬月額</th>
              <th className="p-3 text-right">健康保険料（月額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（年額）</th>
            </tr>
          </thead>
          <tbody>
            {edges.map((x) => (
              <tr key={x.m} className={`border-b border-gray-100 ${x.m === 791667 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">
                  {x.label}
                  <span className="block text-xs text-text-muted">年収{yen(x.m * 12)}</span>
                </td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.grade)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.health / 12)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト試算（東京都・協会けんぽ・独身・40歳未満・賞与なし）。健康保険料には子ども・子育て支援金を含みます。厚生年金保険料はこの範囲ではすべて上限の月{yen(r.pension / 12)}です。
      </p>
      <p className="mb-10">
        年収950万円（月給約79.1万円）は標準報酬月額79万円の等級にあります（報酬月額77万円以上81万円未満・
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
        月給80.9万円から81万円（年収972万円）に上がると標準報酬月額が83万円になり、手取りは年{yen(e(809000).net - e(810000).net)}減ります。
        境目の前の手取りを上回るのは月給{(recover / 10000).toFixed(1)}万円からです（当サイト試算）。
      </p>

      <h2>年収950万円のふるさと納税の控除上限（目安）</h2>
      <p>
        総務省は、ふるさと納税の控除を「所得税からの控除」「住民税の基本分」「住民税の特例分」の3つに分け、特例分が住民税所得割額の2割を超えると自己負担が2,000円を超えると説明しています（
        <a href={FURUSATO_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">総務省 ふるさと納税ポータル「税金の控除について」</a>）。
        自己負担2,000円で収まる寄附額の上限は、特例分がちょうど所得割額の2割になる額で、次の式で求められます。
      </p>
      <p className="my-3 p-3 bg-gray-50 rounded text-sm">
        上限の目安 ＝ 住民税所得割額 × 20% ÷（90% − 所得税の税率 × 1.021）＋ 2,000円
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">年収</th>
              <th className="p-3 text-right">住民税所得割額</th>
              <th className="p-3 text-right">式に使う所得税率</th>
              <th className="p-3 text-right rounded-tr-lg">控除上限の目安</th>
            </tr>
          </thead>
          <tbody>
            {fRows.map((x) => (
              <tr key={x.a} className={`border-b border-gray-100 ${x.a === A ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{man(x.a).replace("約", "")}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.shotokuwari)}</td>
                <td className="p-3 text-right whitespace-nowrap">{Math.round(x.rate * 100)}%</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.limit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト計算（東京都・独身・40歳未満・賞与なし・社会保険料控除と基礎控除のほかに控除がない場合）。住民税所得割額は課税所得×10%から調整控除2,500円を差し引いた額。式に使う所得税率は、住民税の課税所得から人的控除差調整額（5万円）を差し引いた額で判定しています。{CHECKED}に総務省のページで式を確認。
      </p>
      <p className="mb-10">
        年収950万円の目安は{yen(f.limit)}です。配偶者控除・扶養控除、医療費控除、住宅ローン控除などがあると上限は下がります。
        ワンストップ特例を使った場合も控除の合計額は同じで、所得税分を含めて翌年度の住民税から差し引かれます（総務省 同ページ）。
        具体的な上限は、お住まいの市区町村の案内で確認してください。年収1000万円前後の転職を考えている方は
        <Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向けの転職エージェント</Link>も参考にしてください。
      </p>
    </TakeHomePage>
  );
}
