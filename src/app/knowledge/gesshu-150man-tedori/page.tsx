import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen, shareAbove } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-150man-tedori/" },
  title: "月収150万円の手取りは約98.9万円【2026年・令和8年の税制で試算】転職1年目の手取りは前年の年収で変わる",
  description:
    "会社員の額面の月収150万円の手取りを、令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月約98.9万円です。前年の年収が低い転職1年目の手取り、健康保険料が上限になる月収135.5万円の境目も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月収150万円の手取りは約98.9万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月収150万円の手取りと内訳、転職1年目の住民税の違いを試算しています。",
  },
};

const MONTHLY = 1500000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const tax = (r.incomeTax + r.residentTax) / 12;
const table = [1200000, 1300000, 1354000, 1355000, 1400000, 1500000, 1600000, 2000000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
// 転職1年目：社会保険料と所得税は今年の月収150万円、住民税は前年の年収で計算
const first = [6000000, 8000000, 10000000, 12000000, 18000000].map((prev) => {
  const p = calcTakeHome(prev);
  return { prev, resident: p.residentTax / 12, net: (r.annual - r.social - r.incomeTax - p.residentTax) / 12 };
});
const h = "p-3 text-right";
const c = "p-3 text-right whitespace-nowrap";

const faq = [
  {
    q: "月収150万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの会社員の前提で、月${yen(r.netMonthly)}です（当サイト試算）。額面に対する割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収150万円の年収はいくらですか？",
    a: `賞与がない場合は1,800万円です。年間の手取りは${yen(r.net)}が目安です。賞与がある場合は年収がさらに増えるため、年収別のページで確認してください。`,
  },
  {
    q: "月収150万円の所得税率は何%ですか？",
    a: `賞与なしの場合、課税所得は${yen(r.taxable)}で、適用される最高税率は33%です（国税庁 No.2260・当サイト試算）。33%がかかるのは課税所得のうち900万円以上の部分で、全体にかかるわけではありません。`,
  },
  {
    q: "転職して月収150万円になった年は、手取りが多くなりますか？",
    a: `住民税は前年の所得で決まるため、前年の年収が低いと一時的に多くなります。前年の年収が800万円だった場合の手取りは月${yen(first[1].net)}で、2年目以降より月${yen(first[1].net - r.netMonthly)}多い計算です（当サイト試算）。翌年6月から住民税が上がります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-150man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収150万円の手取り"
      h1="月収150万円の手取りは約98.9万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            会社員の額面の月収150万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約98.9万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen(tax)}差し引かれ、額面の{pct(r.rate)}が残ります。
          </p>
          <p className="mt-2">
            ただし、住民税は前年の所得で決まります。前年の年収が800万円だった方が転職して月収150万円になった場合、住民税が上がるまでの手取りは月{yen(first[1].net)}です。
            以下の内訳は、同じ月収が続いた場合の年収換算（1,800万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収120万〜200万円の手取り（早見表）"
      compare={[1200000, 1300000, 1400000, 1500000, 1600000, 2000000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className={h}>健康保険の標準報酬月額</th>
                  <th className={h}>社会保険料（月額）</th>
                  <th className={`${h} rounded-tr-lg`}>手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className={c}>{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className={c}>{yen(x.r.social / 12)}</td>
                    <td className={c}>{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>1つ目の表は年収換算、2つ目の表は額面の月収ごとの月額です（当サイト試算・40歳未満・賞与なし）。</p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-1800man/", label: "年収1800万円の手取り" },
        { href: "/knowledge/gesshu-100man-tedori/", label: "月収100万円の手取り" },
        { href: "/knowledge/gesshu-90man-tedori/", label: "月収90万円の手取り" },
        { href: "/knowledge/bonus-90man-tedori/", label: "ボーナス90万円の手取り" },
        { href: "/type/high-class/", label: "ハイクラス向けの転職エージェント" },
        { href: "/review/robert-walters/", label: "ロバート・ウォルターズの評判" },
      ]}
    >
      <h2>転職1年目の手取りは前年の年収で変わる</h2>
      <p>
        会社員の住民税は、前年の所得をもとに決まった年税額を6月から翌年5月までの12回に分けて差し引く特別徴収が原則です（
        <a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">地方税法 第321条の5</a>）。
        転職で月収が150万円に上がっても、住民税はすぐには上がりません。前年の年収別に試算すると次のとおりです。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">前年の年収</th>
              <th className={h}>住民税（月額）</th>
              <th className={h}>月収150万円の手取り</th>
              <th className={`${h} rounded-tr-lg`}>住民税が上がった後との差</th>
            </tr>
          </thead>
          <tbody>
            {first.map((x) => (
              <tr key={x.prev} className={`border-b border-gray-100 ${x.prev === r.annual ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{(x.prev / 10000).toLocaleString("ja-JP")}万円</td>
                <td className={c}>{yen(x.resident)}</td>
                <td className={c}>{yen(x.net)}</td>
                <td className={c}>{x.prev === r.annual ? "—" : `+${yen(x.net - r.netMonthly)}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">※当サイト試算（40歳未満・独身・賞与なし）。社会保険料と所得税は月収150万円が1年続いた場合の年額を12等分しています。年の途中で転職した年は、その年の所得税がこの表と異なります。</p>
      <p className="mb-10">
        前年の年収が600万円の方は、住民税が切り替わると手取りが月{yen(first[0].net - r.netMonthly)}減る計算です。1年目の手取りに合わせて家賃やローンを決めると、翌年6月以降の負担が重くなるため、2年目以降の手取り（月{yen(r.netMonthly)}）を基準に考えることをおすすめします。
      </p>

      <h2>月収135.5万円で健康保険料も上限になる</h2>
      <p className="mb-10">
        健康保険の標準報酬月額は139万円が最高の区分で、報酬月額135.5万円以上はすべて139万円として計算します（健康保険法 第40条）。厚生年金は標準報酬月額65万円が上限です。
        そのため月収150万円の健康保険料は月{yen(r.health / 12)}、厚生年金保険料は月{yen(r.pension / 12)}で、月収200万円でも同じ額です。
        月収が上がったときに増える社会保険料は雇用保険料だけになり、増えた分の負担は所得税と住民税が中心になります。月収150万円から160万円に上がると、手取りは月{yen(calcTakeHome(1600000 * 12).netMonthly - r.netMonthly)}増えます（当サイト試算）。
      </p>

      <h2>月収150万円（年収1,800万円）の人の割合</h2>
      <p className="mb-10">
        国税庁「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した給与所得者のうち、年間の給与が1,500万円を超える人は{shareAbove(1500)}、2,000万円を超える人は{shareAbove(2000)}です（第16表・当サイト計算）。賞与なしで月収150万円の方は、この間の層に入ります。
        賞与がある会社では月収が150万円未満でも年収1,800万円に届きます。その場合の税額や控除は<Link href="/knowledge/tedori-1800man/" className="text-teal font-bold hover:underline">年収1800万円の手取り</Link>のページで解説しています。
      </p>
    </TakeHomePage>
  );
}
