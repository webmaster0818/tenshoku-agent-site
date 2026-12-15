import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand, marginalRate } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-1700man/" },
  title: "年収1700万円の手取りは約1,131.9万円・月約94.3万円【2026年・令和8年の税制で試算】共働きの世帯年収1700万円との差",
  description:
    "年収1700万円の手取りを令和8年分の税制と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約1,131.9万円（約66.6%）、月約94.3万円です。共働きで世帯年収1700万円の場合との手取りの差も、年収の組み合わせ別に掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収1700万円の手取りは約1,131.9万円・月約94.3万円【2026年】",
    description: "令和8年の税制・保険料率で年収1700万円の手取りを試算し、共働きの世帯年収1700万円との差を比較しています。",
  },
};

const r = calcTakeHome(17000000);
const o = calcTakeHome(17000000, true);
const r16 = calcTakeHome(16000000);
const r18 = calcTakeHome(18000000);
const tax = (x: { incomeTax: number; residentTax: number }) => x.incomeTax + x.residentTax;

// 世帯年収1700万円の組み合わせ（1人目・2人目の額面年収）
const pairs = [[1700, 0], [1300, 400], [1200, 500], [1000, 700], [850, 850]].map(([a, b]) => {
  const x = calcTakeHome(a * 10000);
  const y = b ? calcTakeHome(b * 10000) : null;
  return {
    a, b,
    net: x.net + (y ? y.net : 0),
    social: x.social + (y ? y.social : 0),
    tax: tax(x) + (y ? tax(y) : 0),
  };
});
const even = pairs[pairs.length - 1];

const faq = [
  {
    q: "年収1700万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与がある場合は、毎月の手取りはこれより少なくなります。`,
  },
  {
    q: "世帯年収1700万円の手取りはいくらですか？",
    a: `1人で1700万円の場合は${man(r.net)}、夫婦がそれぞれ850万円の場合は合計${man(even.net)}で、共働きのほうが${man(even.net - r.net)}多くなります（いずれも40歳未満・扶養する子なし・賞与なしの当サイト試算）。所得税は1人ごとに計算され、課税所得が高いほど税率が上がるためです。`,
  },
  {
    q: "年収1700万円の所得税率は何%ですか？",
    a: `この試算の課税所得は${yen(r.taxable)}で、900万円以上1,800万円未満の区分（税率${marginalRate(r.taxable)}%）に当たります（国税庁 No.2260）。所得税（復興特別所得税を含む）は年${yen(r.incomeTax)}、住民税は年${yen(r.residentTax)}です。`,
  },
  {
    q: "年収1700万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者のうち、年収1,500万円超2,000万円以下は${shareBand(11)}、1,500万円を超える人は${shareAbove(1500)}です（当サイトで構成割合を計算）。1,700万円を境にした区分は公表されていません。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-1700man/"
      annual={17000000}
      crumb="年収1700万円の手取り"
      h1="年収1700万円の手取りは約1,131.9万円・月約94.3万円【2026年】"
      lead={
        <>
          <p>
            年収1700万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、
            40〜64歳で年{man(o.net)}です。手取りの割合は{pct(r.rate)}で、{man(17000000 - r.net)}が税金と社会保険料として差し引かれます。
          </p>
          <p className="mt-2">
            内訳は社会保険料{man(r.social)}、所得税{man(r.incomeTax)}、住民税{man(r.residentTax)}です。
            同じ1700万円でも、夫婦が850万円ずつ得ている世帯の手取りは合計{man(even.net)}で、1人で得る場合より{man(even.net - r.net)}多くなります。
          </p>
        </>
      }
      compareHeading="年収1400万〜2000万円の手取り比較"
      compare={[14000000, 15000000, 16000000, 17000000, 18000000, 20000000]}
      compareNote={
        <p>
          年収1600万円から1700万円に上がると手取りは{man(r.net - r16.net)}、1700万円から1800万円では{man(r18.net - r.net)}増えます（当サイト試算）。
          1700万円の手前（年収約1,626万円）で健康保険料が上限に達し、それより上では保険料がほとんど増えないためです。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-1600man/", label: "年収1600万円の手取り" },
        { href: "/knowledge/tedori-1800man/", label: "年収1800万円の手取り" },
        { href: "/knowledge/tedori-2000man/", label: "年収2000万円の手取り" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/knowledge/chiba-heikin-nenshu/", label: "千葉県の平均年収" },
        { href: "/type/high-class/", label: "ハイクラス向けの転職エージェント" },
      ]}
    >
      <h2>1人で1700万円と、共働きで世帯年収1700万円の手取りの差</h2>
      <p>
        所得税・住民税と社会保険料は、世帯ではなく1人ごとに計算されます。世帯年収が同じ1700万円でも、年収の分かれ方によって手取りは変わります。組み合わせ別に試算した結果は次のとおりです。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">年収の組み合わせ</th>
              <th className="p-3 text-right">社会保険料の合計</th>
              <th className="p-3 text-right">所得税＋住民税の合計</th>
              <th className="p-3 text-right">世帯の手取り</th>
              <th className="p-3 text-right rounded-tr-lg">1人で1700万円との差</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((x) => (
              <tr key={x.a} className={`border-b border-gray-100 ${x.b === 0 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{x.b ? `${x.a.toLocaleString("ja-JP")}万円＋${x.b}万円` : "1,700万円（1人）"}</td>
                <td className="p-3 text-right whitespace-nowrap">{man(x.social)}</td>
                <td className="p-3 text-right whitespace-nowrap">{man(x.tax)}</td>
                <td className="p-3 text-right whitespace-nowrap">{man(x.net)}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.b ? `＋${man(x.net - r.net).replace("約", "")}` : "－"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">※当サイト試算。2人とも40歳未満・東京都・協会けんぽ・賞与なし・扶養する子なしの前提です。</p>
      <p className="mb-10">
        夫婦がそれぞれ850万円の場合、社会保険料は1人で1700万円の場合より{man(even.social - r.social)}多くなりますが、所得税と住民税は{man(pairs[0].tax - even.tax)}少なくなり、差し引きで手取りが{man(even.net - r.net)}増えます。
        1人で1700万円の場合は最も高い部分に{marginalRate(r.taxable)}%の所得税率がかかるのに対し、850万円の場合は{marginalRate(calcTakeHome(8500000).taxable)}%にとどまるためです。
        2人とも厚生年金に加入している世帯は、納める保険料が多い分、将来の老齢厚生年金もそれぞれに計算されます。
      </p>

      <h2>年収1700万円では配偶者控除を受けられない</h2>
      <p className="mb-10">
        年収1700万円の給与所得は{yen(r.salaryIncome)}です。合計所得金額が1,000万円を超えるため、配偶者に収入がない場合でも、配偶者控除・配偶者特別控除は受けられません（国税庁 No.1191）。
        このため、上の表の「1,700万円（1人）」の手取りは、独身の方でも配偶者に収入がない方でも同じ金額です。
        一方、16歳以上の子などを扶養している場合の扶養控除には本人の所得制限がなく、手取りは試算より多くなります（国税庁 No.1180）。
        転職で年収1700万円前後の提示を受けたときは、額面だけでなく賞与の割合や世帯の働き方も含めて比べることが大切です。この水準の求人を扱うサービスは<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向け転職エージェントの比較</Link>に掲載しています。
      </p>
      <p className="text-xs text-text-muted mb-4">
        出典（このページで追加した資料・2026年12月15日確認）：
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1191 配偶者控除</a>／
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1180 扶養控除</a>
      </p>
    </TakeHomePage>
  );
}
