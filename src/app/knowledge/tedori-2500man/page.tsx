import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareBand, marginalRate } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-2500man/" },
  title: "年収2500万円の手取りは約1,560.4万円・月約130.0万円【2026年・令和8年の税制で試算】",
  description:
    "年収2500万円の手取りを、令和8年分の所得税・住民税と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約1,560.4万円（約62.4%）、月約130.0万円です。所得税率40%の区分、年収約2,545万円を超えると基礎控除が減って手取りが下がる境目、確定申告の要否を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収2500万円の手取りは約1,560.4万円・月約130.0万円【2026年】",
    description: "令和8年の税制・保険料率で年収2500万円の手取りを試算し、基礎控除が減り始める境目を解説しています。",
  },
};

const ANNUAL = 25000000;
const CHECKED = "2026年12月1日";
const r = calcTakeHome(ANNUAL);
const o = calcTakeHome(ANNUAL, true);
const b1 = calcTakeHome(25450000);
const b2 = calcTakeHome(25460000);

const faq = [
  {
    q: "年収2500万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与の比率が高い給与体系では、毎月の手取りはこれより少なくなります。`,
  },
  {
    q: "年収2500万円の所得税率は何%ですか？",
    a: `給与所得控除195万円・基礎控除62万円・社会保険料控除を差し引いた課税所得は${r.taxable.toLocaleString("ja-JP")}円で、所得税の速算表では${marginalRate(r.taxable)}%の区分（1,800万円以上4,000万円未満）です。住民税の所得割10%を合わせると、課税所得のうち1,800万円を超える部分には50%（復興特別所得税を除く）がかかります（国税庁 No.2260・当サイト試算）。`,
  },
  {
    q: "年収2500万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者5,163万人のうち、2,000万円超2,500万円以下は16.7万人（${shareBand(12)}）、2,500万円超は19.6万人（${shareBand(13)}）です。`,
  },
  {
    q: "年収2500万円の会社員は確定申告が必要ですか？",
    a: "必要です。給与の年間収入金額が2,000万円を超える方は年末調整の対象とならず、ご自身で確定申告を行います（国税庁 No.1900）。",
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-2500man/"
      annual={ANNUAL}
      crumb="年収2500万円の手取り"
      h1="年収2500万円の手取りは約1,560.4万円・月約130.0万円【2026年】"
      lead={
        <>
          <p>
            年収2500万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、40〜64歳で年{man(o.net)}です。年収の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            差し引かれる{man(ANNUAL - r.net)}の内訳は、社会保険料{man(r.social)}、所得税{man(r.incomeTax)}、住民税{man(r.residentTax)}です。社会保険料は上限に達しているため、差し引かれる額の約{Math.round(((r.incomeTax + r.residentTax) / (ANNUAL - r.net)) * 100)}%を税金が占めます。
          </p>
        </>
      }
      compareHeading="年収2000万〜3000万円の手取り比較"
      compare={[20000000, 22000000, 25000000, 26000000, 27000000, 30000000]}
      compareNote={
        <p>
          年収2500万円から2600万円に増えると、手取りは年{man(calcTakeHome(26000000).net - r.net)}増えます。100万円の増加に対して手取りの増加が小さいのは、税率40%の区分に加えて、この間で所得税の基礎控除が62万円から32万円に減るためです（当サイト試算・40歳未満）。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-2000man/", label: "年収2000万円の手取り" },
        { href: "/knowledge/tedori-3000man/", label: "年収3000万円の手取り" },
        { href: "/knowledge/tedori-1300man/", label: "年収1300万円の手取り" },
        { href: "/knowledge/nenshu-2000man-shokugyo/", label: "年収2000万円の職業" },
        { href: "/type/high-class/", label: "ハイクラス向けの転職エージェント" },
        { href: "/company/", label: "企業別の平均年収（有価証券報告書）" },
      ]}
    >
      <h2>年収約2,545万円を超えると基礎控除が減り始める</h2>
      <p>
        所得税の基礎控除は、合計所得金額2,350万円以下は62万円ですが、2,350万円超2,400万円以下は48万円、2,400万円超2,450万円以下は32万円と段階的に減り、2,500万円を超えると0円になります（国税庁 No.1199）。
        給与だけの方の合計所得金額は「年収－給与所得控除195万円」のため、年収2500万円の合計所得金額は{yen(r.salaryIncome)}で、基礎控除は満額の62万円です。
      </p>
      <p>
        基礎控除が48万円に下がるのは、合計所得金額が2,350万円を超える<strong>年収約2,545万円超</strong>からです。基礎控除は階段状に減るため、境目を少し超えると手取りが減ります。
        同じ前提で計算すると、年収2,545万円の手取りは{yen(b1.net)}、年収2,546万円では{yen(b2.net)}で、年収が1万円増えると手取りは{yen(b1.net - b2.net)}減ります（当サイト試算・40歳未満）。
      </p>
      <p className="text-xs text-text-muted mb-4">
        出典（{CHECKED}確認）：
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1199 基礎控除</a>／
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.2260 所得税の税率</a>／
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1900 給与所得者で確定申告が必要な人</a>
      </p>
      <h2>社会保険料は健康保険・厚生年金とも上限</h2>
      <p className="mb-10">
        健康保険の標準報酬月額は139万円が上限（健康保険法 第40条）、厚生年金は65万円が上限です。年収2500万円（月給約208.3万円）ではいずれも上限に当たるため、
        社会保険料は年{yen(r.social)}で、年収に対する割合は{pct(r.social / ANNUAL)}にとどまります。雇用保険料には上限がなく、賃金の0.5%がかかります。
        年収1000万円以上の求人を扱う転職エージェントは<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向け転職エージェントの比較</Link>に掲載しています。
      </p>
    </TakeHomePage>
  );
}
