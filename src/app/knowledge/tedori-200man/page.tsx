import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-200man/" },
  title: "年収200万円の手取りは約164.5万円・月約13.7万円【2026年・令和8年の税制で試算】",
  description:
    "年収200万円の手取りを、令和8年分の基礎控除・給与所得控除と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約164.5万円、月約13.7万円です。令和8年分は所得税が0円になる理由と、年収180万〜300万円との比較を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収200万円の手取りは約164.5万円・月約13.7万円【2026年】",
    description: "令和8年の税制・保険料率で年収200万円の手取りを試算し、所得税が0円になる理由を解説しています。",
  },
};

const ANNUAL = 2000000;
const CHECKED = "2026年12月1日";
const r = calcTakeHome(ANNUAL);
const o = calcTakeHome(ANNUAL, true);
const r220 = calcTakeHome(2200000);
const firstYear = (r.net + r.residentTax) / 12;

const faq = [
  {
    q: "年収200万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${yen(r.netMonthly)}、40〜64歳は月${yen(o.netMonthly)}が目安です（当サイト試算）。賞与がある会社では月給が低くなるため、毎月の手取りはこれより少なくなります。`,
  },
  {
    q: "年収200万円で所得税はかかりますか？",
    a: `令和8年分の制度では、給与所得控除74万円・基礎控除104万円・社会保険料控除${yen(r.social)}を差し引くと課税所得が0円になるため、所得税はかかりません（国税庁 No.1410・No.1199・当サイト試算）。住民税は基礎控除が43万円のままのため、年${yen(r.residentTax)}がかかります。`,
  },
  {
    q: "年収200万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者のうち、100万円超200万円以下が${shareBand(1)}、200万円超300万円以下が${shareBand(2)}です。年収200万円を超える人の割合は${shareAbove(200)}です（人数から当サイトで集計）。`,
  },
  {
    q: "入社1年目の手取りはいくらですか？",
    a: `住民税は前年の所得をもとに翌年6月から差し引かれます（総務省 個人住民税）。前年に住民税が課税される所得がない場合、同じ年収200万円でも手取りは月${yen(firstYear)}程度になり、翌年6月から月${yen(r.residentTax / 12)}程度の住民税が差し引かれます（当サイト試算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-200man/"
      annual={ANNUAL}
      crumb="年収200万円の手取り"
      h1="年収200万円の手取りは約164.5万円・月約13.7万円【2026年】"
      lead={
        <>
          <p>
            年収200万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、40〜64歳で年{man(o.net)}です。年収の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            差し引かれる{man(ANNUAL - r.net)}の大半は社会保険料（{man(r.social)}）で、所得税は0円、住民税は年{man(r.residentTax)}です。令和8年分から基礎控除と給与所得控除が引き上げられたため、年収200万円では所得税がかかりません。
          </p>
        </>
      }
      compareHeading="年収180万〜300万円の手取り比較"
      compare={[1800000, 2000000, 2200000, 2400000, 2800000, 3000000]}
      compareNote={
        <p>
          年収200万円から20万円増えて220万円になると、手取りは年{man(r220.net - r.net)}増えます。年収220万円では所得税が年{yen(r220.incomeTax)}かかり始めます（当サイト試算・40歳未満）。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-240man/", label: "年収240万円の手取り" },
        { href: "/knowledge/tedori-300man/", label: "年収300万円の手取り" },
        { href: "/knowledge/tedori-320man/", label: "年収320万円の手取り" },
        { href: "/knowledge/tedori-14man-hitorigurashi/", label: "手取り14万円で一人暮らしはできるか" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/compare/salary-up/", label: "転職エージェント各社の年収アップ実績の比較" },
      ]}
    >
      <h2>令和8年分は年収200万円で所得税が0円になる理由</h2>
      <p>
        令和8年分の給与所得控除は、給与の収入金額が220万円までは一律74万円です（国税庁 No.1410）。年収200万円の給与所得は{yen(r.salaryIncome)}となります。
        所得税の基礎控除は、合計所得金額132万円以下の方は令和8年分で104万円です（国税庁 No.1199）。
      </p>
      <p>
        給与所得{yen(r.salaryIncome)}から基礎控除104万円と社会保険料控除{yen(r.social)}を差し引くと0円を下回るため、課税所得は0円、所得税も0円となります（当サイト試算）。
        同じ前提で計算すると、所得税がかかり始めるのは年収約209万円からです。
      </p>
      <p>
        一方、住民税の基礎控除は43万円のままで改正されていないため（総務省 説明資料）、住民税の課税所得は{yen(r.residentTaxable)}となり、所得割と均等割等を合わせて年{yen(r.residentTax)}がかかります。
      </p>
      <p className="text-xs text-text-muted mb-4">
        出典（{CHECKED}確認）：
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1410 給与所得控除</a>／
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1199 基礎控除</a>
      </p>
      <h3>社会保険料の内訳</h3>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">項目（40歳未満）</th>
              <th className="p-3 text-right rounded-tr-lg">年額</th>
            </tr>
          </thead>
          <tbody>
            {[
              { l: "健康保険料（子ども・子育て支援金を含む）", v: r.health },
              { l: "厚生年金保険料", v: r.pension },
              { l: "雇用保険料", v: r.employment },
            ].map((x) => (
              <tr key={x.l} className="border-b border-gray-100">
                <td className="p-3">{x.l}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.v)}</td>
              </tr>
            ))}
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">社会保険料の合計</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.social)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        月給約16.7万円の標準報酬月額は17万円で、これに協会けんぽ東京支部と厚生年金の料率を掛けて計算しています（当サイト試算）。
        年収200万円前後から転職で年収を上げたい場合は、年収アップの実績を公表している転職エージェントを
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>
    </TakeHomePage>
  );
}
