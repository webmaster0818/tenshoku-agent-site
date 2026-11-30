import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand, marginalRate } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-1300man/" },
  title: "年収1300万円の手取りは約917.9万円・月約76.4万円【2026年・令和8年の税制で試算】",
  description:
    "年収1300万円の手取りを、令和8年分の所得税・住民税と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約917.9万円（約70.6%）、月約76.4万円です。課税所得が所得税率23%と33%の境目の900万円付近になる点と、年収1000万〜1500万円との比較を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収1300万円の手取りは約917.9万円・月約76.4万円【2026年】",
    description: "令和8年の税制・保険料率で年収1300万円の手取りを試算し、所得税率の境目を解説しています。",
  },
};

const ANNUAL = 13000000;
const CHECKED = "2026年12月1日";
const r = calcTakeHome(ANNUAL);
const o = calcTakeHome(ANNUAL, true);
const r1310 = calcTakeHome(13100000);

const faq = [
  {
    q: "年収1300万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与の比率が高い給与体系では、毎月の手取りはこれより少なくなります。`,
  },
  {
    q: "年収1300万円の所得税率は何%ですか？",
    a: `給与所得控除195万円・基礎控除62万円・社会保険料控除を差し引いた課税所得は${r.taxable.toLocaleString("ja-JP")}円で、所得税の速算表では${marginalRate(r.taxable)}%の区分（695万円以上900万円未満）です。課税所得が900万円以上になると33%の区分に入ります（国税庁 No.2260・当サイト試算）。`,
  },
  {
    q: "年収1000万円を超える人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者のうち、1,000万円超1,500万円以下が${shareBand(10)}、年収1,000万円を超える人の割合は${shareAbove(1000)}です（人数から当サイトで集計）。`,
  },
  {
    q: "年収1300万円の会社員は確定申告が必要ですか？",
    a: "給与の年間収入金額が2,000万円以下で、給与を1か所から受けている場合は、年末調整で精算されるため原則として確定申告は不要です。給与以外の所得が20万円を超える場合などは確定申告が必要です（国税庁 No.1900）。",
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-1300man/"
      annual={ANNUAL}
      crumb="年収1300万円の手取り"
      h1="年収1300万円の手取りは約917.9万円・月約76.4万円【2026年】"
      lead={
        <>
          <p>
            年収1300万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、40〜64歳で年{man(o.net)}です。年収の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            差し引かれる{man(ANNUAL - r.net)}の内訳は、社会保険料{man(r.social)}、所得税{man(r.incomeTax)}、住民税{man(r.residentTax)}です。課税所得は{r.taxable.toLocaleString("ja-JP")}円で、所得税率が23%から33%に上がる900万円の直前にあたります。
          </p>
        </>
      }
      compareHeading="年収1000万〜1500万円の手取り比較"
      compare={[10000000, 12000000, 13000000, 14000000, 15000000]}
      compareNote={
        <p>
          年収1300万円から1400万円に増えると、手取りは年{man(calcTakeHome(14000000).net - r.net)}増えます。年収1200万→1300万円の増加（年{man(r.net - calcTakeHome(12000000).net)}）より小さいのは、課税所得の一部に33%の税率がかかるためです（当サイト試算・40歳未満）。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-1200man/", label: "年収1200万円の手取り" },
        { href: "/knowledge/tedori-1500man/", label: "年収1500万円の手取り" },
        { href: "/knowledge/tedori-1000man/", label: "年収1000万円の手取り" },
        { href: "/knowledge/tedori-2500man/", label: "年収2500万円の手取り" },
        { href: "/knowledge/nenshu-1000man-shokugyo/", label: "年収1000万円の職業" },
        { href: "/type/high-class/", label: "ハイクラス向けの転職エージェント" },
      ]}
    >
      <h2>年収1300万円は所得税率23%と33%の境目</h2>
      <p>
        所得税の速算表では、課税される所得金額が695万円から899万9千円までは税率23%、900万円から1,799万9千円までは33%です（国税庁 No.2260）。
        年収1300万円の課税所得は{r.taxable.toLocaleString("ja-JP")}円で、23%の区分の上限近くにあります。同じ前提で計算すると、<strong>年収約1,301万円</strong>から課税所得が900万円を超え、超えた部分に33%がかかります（当サイト試算）。
      </p>
      <p>
        住民税の所得割10%と復興特別所得税（所得税額の2.1%）を合わせると、33%の区分では課税所得が1万円増えるごとに約4.4千円の税金が増えます。年収1300万円から10万円増えた場合の手取りの増加は年{yen(r1310.net - r.net)}です（当サイト試算・40歳未満）。
      </p>
      <p className="text-xs text-text-muted mb-4">
        出典（{CHECKED}確認）：
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.2260 所得税の税率</a>／
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1410 給与所得控除</a>／
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className="hover:underline">国税庁 No.1900 給与所得者で確定申告が必要な人</a>
      </p>
      <h2>社会保険料は厚生年金だけが上限に達している</h2>
      <p className="mb-10">
        年収1300万円（月給約108.3万円）の標準報酬月額は、健康保険が{(r.grade / 10000).toLocaleString("ja-JP")}万円です（健康保険法 第40条の上限は139万円）。厚生年金は標準報酬月額65万円が上限のため、年{yen(r.pension)}で頭打ちになります。
        社会保険料の合計は年{yen(r.social)}で、年収に対する割合は{pct(r.social / ANNUAL)}です。
        年収1000万円以上の求人を扱う転職エージェントは<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向け転職エージェントの比較</Link>に掲載しています。
      </p>
    </TakeHomePage>
  );
}
