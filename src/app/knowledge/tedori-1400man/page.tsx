import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand, marginalRate } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-1400man/" },
  title: "年収1400万円の手取りは約972.0万円・月約81.0万円【2026年・令和8年の税制で試算】",
  description:
    "年収1400万円の手取りを令和8年分の税制と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約972.0万円（約69.4%）、月約81.0万円です。年収1410万円で健康保険の等級が上がり手取りが減る境目も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収1400万円の手取りは約972.0万円・月約81.0万円【2026年】",
    description: "令和8年の税制・保険料率で年収1400万円の手取りを試算し、健康保険の等級が上がる年収1410万円の境目を解説しています。",
  },
};

const ANNUAL = 14000000;
const CHECKED = "2026年12月6日";
const r = calcTakeHome(ANNUAL);
const o = calcTakeHome(ANNUAL, true);
// 賞与なし・12等分の前提で、報酬月額が117.5万円（標準報酬月額121万円の下限）に届く直前と直後
const BEFORE = 14099988;
const AFTER = 14100000;
const RECOVER = 14137000;
const rb = calcTakeHome(BEFORE);
const ra = calcTakeHome(AFTER);
const rr = calcTakeHome(RECOVER);
const steps = [14000000, BEFORE, AFTER, RECOVER, 14200000, 14500000].map((y) => ({ y, c: calcTakeHome(y) }));

const faq = [
  {
    q: "年収1400万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与の比率が高い給与体系では、毎月の手取りはこれより少なくなります。`,
  },
  {
    q: "年収1400万円の所得税率は何%ですか？",
    a: `課税所得は${r.taxable.toLocaleString("ja-JP")}円で、所得税の速算表では${marginalRate(r.taxable)}%の区分（900万円以上1,800万円未満）です。所得税（復興特別所得税を含む）は年${yen(r.incomeTax)}、住民税は年${yen(r.residentTax)}です（国税庁 No.2260・当サイト試算）。`,
  },
  {
    q: "年収1400万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者のうち、1,000万円超1,500万円以下が${shareBand(10)}、年収1,000万円を超える人は${shareAbove(1000)}、1,500万円を超える人は${shareAbove(1500)}です（人数から当サイトで集計）。`,
  },
  {
    q: "年収が1400万円から少し上がると手取りが減ることはありますか？",
    a: `賞与なしで12等分して支給される場合、報酬月額が117.5万円（年収1,410万円）に届くと健康保険の標準報酬月額が115万円から121万円に上がります。この前提では、年収${BEFORE.toLocaleString("ja-JP")}円の手取り${yen(rb.net)}に対し、年収1,410万円の手取りは${yen(ra.net)}で、${yen(rb.net - ra.net)}少なくなります（当サイト試算・40歳未満）。標準報酬月額は原則として4〜6月の報酬の平均で決まるため、実際の影響はその時期の支給額によります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-1400man/"
      annual={ANNUAL}
      crumb="年収1400万円の手取り"
      h1="年収1400万円の手取りは約972.0万円・月約81.0万円【2026年】"
      lead={
        <>
          <p>
            年収1400万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、40〜64歳で年{man(o.net)}です。年収の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            差し引かれる{man(ANNUAL - r.net)}の内訳は、社会保険料{man(r.social)}、所得税{man(r.incomeTax)}、住民税{man(r.residentTax)}です。課税所得は{r.taxable.toLocaleString("ja-JP")}円で、所得税率33%の区分に入っています。
          </p>
        </>
      }
      compareHeading="年収1200万〜1600万円の手取り比較"
      compare={[12000000, 13000000, 14000000, 15000000, 16000000]}
      compareNote={
        <p>
          年収1300万円から1400万円に増えると、手取りは年{man(r.net - calcTakeHome(13000000).net)}増えます。1400万円から1500万円への増加は年{man(calcTakeHome(15000000).net - r.net)}で、増えた100万円のうち手元に残るのは半分程度です（当サイト試算・40歳未満）。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-1300man/", label: "年収1300万円の手取り" },
        { href: "/knowledge/tedori-1500man/", label: "年収1500万円の手取り" },
        { href: "/knowledge/tedori-1200man/", label: "年収1200万円の手取り" },
        { href: "/knowledge/tedori-1600man/", label: "年収1600万円の手取り" },
        { href: "/knowledge/nenshu-1000man-shokugyo/", label: "年収1000万円の職業" },
        { href: "/knowledge/tedori-gesshu-25man/", label: "手取り25万円の年収" },
        { href: "/type/high-class/", label: "ハイクラス向けの転職エージェント" },
      ]}
    >
      <h2>年収1410万円で健康保険の等級が上がり、手取りが一時的に減る</h2>
      <p>
        健康保険の標準報酬月額は、報酬月額111.5万円以上117.5万円未満が115万円、117.5万円以上123.5万円未満が121万円です（健康保険法 第40条）。
        年収1400万円を賞与なしで12等分すると報酬月額は約116.7万円で、115万円の等級の上限近くにあります。報酬月額が117.5万円に届く年収1,410万円で等級が1つ上がり、健康保険料（介護保険料を除く）と子ども・子育て支援金が年約3.6万円増えます。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">年収</th>
              <th className="p-3 text-right">健康保険の標準報酬月額</th>
              <th className="p-3 text-right">社会保険料（年）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（年）</th>
            </tr>
          </thead>
          <tbody>
            {steps.map(({ y, c }) => (
              <tr key={y} className="border-b border-gray-100">
                <td className="p-3">{y.toLocaleString("ja-JP")}円</td>
                <td className="p-3 text-right whitespace-nowrap">{(c.grade / 10000).toLocaleString("ja-JP")}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(c.social)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(c.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト試算（東京都・協会けんぽ・独身・40歳未満・賞与なしで12等分）。協会けんぽ東京支部の令和8年度の健康保険料率9.85%と子ども・子育て支援金率0.23%を使っています。
      </p>
      <p>
        この前提では、年収{BEFORE.toLocaleString("ja-JP")}円から1,410万円に上がると手取りは{yen(rb.net - ra.net)}減ります。
        手取りが年収{BEFORE.toLocaleString("ja-JP")}円のときの水準に戻るのは<strong>年収約1,413.7万円（手取り{yen(rr.net)}）</strong>からです。
        年収1400万円前後で昇給やオファー年収を比べるときは、月給と賞与の配分も確認すると、手取りの差を正しく見積もれます。
      </p>
      <p className="text-xs text-text-muted mb-4">
        出典（{CHECKED}確認）：
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="hover:underline">e-Gov法令検索 健康保険法 第40条</a>／
        <a href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08" target="_blank" rel="noopener noreferrer" className="hover:underline">協会けんぽ 令和8年度 都道府県単位保険料率</a>／
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.2260 所得税の税率</a>
      </p>
      <h2>所得税と住民税が社会保険料より大きくなる</h2>
      <p className="mb-10">
        厚生年金は標準報酬月額65万円が上限のため、年{yen(r.pension)}で頭打ちです。一方、所得税は課税所得のうち900万円を超える部分に33%がかかり、所得税と住民税の合計は年{yen(r.incomeTax + r.residentTax)}で、社会保険料（年{yen(r.social)}）の約{((r.incomeTax + r.residentTax) / r.social).toFixed(1)}倍です。
        給与所得控除は年収850万円超で上限の195万円に達しているため、年収が増えた分はそのまま課税所得に加わります（国税庁 No.1410・当サイト試算）。
        年収1000万円以上の求人を扱う転職エージェントは<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向け転職エージェントの比較</Link>に掲載しています。
      </p>
    </TakeHomePage>
  );
}
