import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-320man/" },
  title: "年収320万円の手取りは約257.7万円・月約21.4万円【2026年・令和8年の税制で試算】",
  description:
    "年収320万円の手取りを、令和8年分の基礎控除・給与所得控除と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約257.7万円（約80.6%）、月約21.4万円です。年収300万円と社会保険料がほぼ同じになる理由、年収324万円で手取りが減る境目も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収320万円の手取りは約257.7万円・月約21.4万円【2026年】",
    description: "令和8年の税制・保険料率で年収320万円の手取りを試算し、標準報酬月額の境目を解説しています。",
  },
};

const ANNUAL = 3200000;
const CHECKED = "2026年12月1日";
const r = calcTakeHome(ANNUAL);
const o = calcTakeHome(ANNUAL, true);
const r300 = calcTakeHome(3000000);
const r323 = calcTakeHome(3230000);
const r324 = calcTakeHome(3240000);

const faq = [
  {
    q: "年収320万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${yen(r.netMonthly)}、40〜64歳は月${yen(o.netMonthly)}が目安です（当サイト試算）。賞与がある会社では月給が低くなるため、毎月の手取りはこれより少なくなります。`,
  },
  {
    q: "年収320万円の所得税と住民税はいくらですか？",
    a: `令和8年分の制度で、給与所得控除104万円・基礎控除104万円・社会保険料控除を差し引いた課税所得は${r.taxable.toLocaleString("ja-JP")}円で、所得税（復興特別所得税を含む）は年${yen(r.incomeTax)}です。住民税は年${yen(r.residentTax)}です（当サイト試算）。`,
  },
  {
    q: "年収320万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、300万円超400万円以下が${shareBand(3)}で、14の給与階級のうち最も多い階級です。年収300万円を超える人の割合は${shareAbove(300)}です（人数から当サイトで集計）。`,
  },
  {
    q: "年収300万円と320万円で手取りはどのくらい違いますか？",
    a: `40歳未満で年${man(r.net - r300.net)}の差です（当サイト試算）。年収が20万円増えても、標準報酬月額が同じ26万円のため社会保険料はほとんど変わらず、増えた分の多くが手取りに残ります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-320man/"
      annual={ANNUAL}
      crumb="年収320万円の手取り"
      h1="年収320万円の手取りは約257.7万円・月約21.4万円【2026年】"
      lead={
        <>
          <p>
            年収320万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、40〜64歳で年{man(o.net)}です。年収の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            差し引かれる額は社会保険料{man(r.social)}、所得税{man(r.incomeTax)}、住民税{man(r.residentTax)}です。月給約26.7万円は標準報酬月額26万円の等級に入るため、年収300万円とほぼ同じ社会保険料で済み、手取りの割合は年収300万円（{pct(r300.rate)}）より高くなります。
          </p>
        </>
      }
      compareHeading="年収280万〜400万円の手取り比較"
      compare={[2800000, 3000000, 3200000, 3500000, 3600000, 4000000]}
      compareNote={
        <p>
          年収300万円から320万円に増えると手取りは年{man(r.net - r300.net)}増えますが、320万円から350万円では社会保険料の等級が上がるため、30万円の増加に対して手取りの増加は年{man(calcTakeHome(3500000).net - r.net)}です（当サイト試算・40歳未満）。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-300man/", label: "年収300万円の手取り" },
        { href: "/knowledge/tedori-350man/", label: "年収350万円の手取り" },
        { href: "/knowledge/tedori-200man/", label: "年収200万円の手取り" },
        { href: "/knowledge/gesshu-27man-tedori/", label: "月収27万円の手取り" },
        { href: "/knowledge/bonus-50man-tedori/", label: "ボーナス50万円の手取り" },
        { href: "/compare/salary-up/", label: "転職エージェント各社の年収アップ実績の比較" },
      ]}
    >
      <h2>年収324万円で手取りが減る境目</h2>
      <p>
        健康保険と厚生年金の保険料は、月給そのものではなく「標準報酬月額」に料率を掛けて決まります。報酬月額25万円以上27万円未満は標準報酬月額26万円、27万円以上29万円未満は28万円です（健康保険法 第40条）。
        年収320万円（月給約26.7万円）は26万円の等級に入り、年収を12で割った月給が27万円に達する<strong>年収324万円</strong>から28万円の等級に上がります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">年収</th>
              <th className="p-3 text-right">標準報酬月額</th>
              <th className="p-3 text-right">社会保険料（年額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（年額）</th>
            </tr>
          </thead>
          <tbody>
            {[r300, r, r323, r324].map((x) => (
              <tr key={x.annual} className={`border-b border-gray-100 ${x.annual === ANNUAL ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{(x.annual / 10000).toLocaleString("ja-JP")}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{(x.grade / 10000).toLocaleString("ja-JP")}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.social)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        年収323万円から324万円に1万円増えると、社会保険料が年{yen(r324.social - r323.social)}増え、手取りは年{yen(r323.net - r324.net)}減ります（当サイト試算・40歳未満・賞与なし）。
        実際の標準報酬月額は、毎年4〜6月に支払われた報酬の平均で決まる（定時決定）ため、残業代の多い月があると等級が変わります。
      </p>
      <p className="text-xs text-text-muted mb-4">
        出典（{CHECKED}確認）：
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="hover:underline">e-Gov法令検索 健康保険法 第40条</a>／
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1410 給与所得控除</a>
      </p>
      <p className="mb-10">
        年収320万円前後から転職で年収を上げたい場合は、年収アップの実績を公表している転職エージェントを
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>
    </TakeHomePage>
  );
}
