import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-17man-tedori/" },
  title: "月給17万円の手取りは約14.0万円【2026年・令和8年の税制で試算】厚生年金に40年加入した場合の年金額の目安も掲載",
  description:
    "額面の月給17万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月約14.0万円（約82.4%）で、所得税は0円です。月給16.5万円・17.5万円で手取りが逆転する境目と、日本年金機構の計算式による老齢年金の目安も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月給17万円の手取りは約14.0万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月給17万円の手取りと内訳、将来の年金額の目安を試算しています。",
  },
};

const MONTHLY = 170000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const table = [150000, 160000, 164000, 165000, 170000, 174000, 175000, 180000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
const t = (m: number) => table.find((x) => x.m === m)!.r;
// 所得税がかかり始める月給（1,000円刻み）
const taxStart = (() => {
  for (let m = 170000; m < 200000; m += 1000) if (calcTakeHome(m * 12).incomeTax > 0) return m;
  return 0;
})();

// 日本年金機構「老齢年金ガイド 令和8年度版」：報酬比例部分（平成15年4月以降）＝平均標準報酬額×5.481/1000×加入月数
// 老齢基礎年金の満額 年額847,300円（昭和31年4月2日以後生まれ）
const PENSION_URL = "https://www.nenkin.go.jp/service/pamphlet/kyufu.files/LK03.pdf";
const CHECKED = "2026年12月13日";
const BASIC_FULL = 847300;
const MONTHS = 480;
const hirei = (grade: number) => Math.round((grade * 5.481) / 1000 * MONTHS);
const pensionRows = [170000, 200000, 260000, 300000].map((m) => {
  const g = calcTakeHome(m * 12).grade;
  const h = hirei(g);
  return { m, g, h, total: h + BASIC_FULL, paid: (calcTakeHome(m * 12).pension / 12) * MONTHS };
});
const p17 = pensionRows[0];

const faq = [
  {
    q: "月給17万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月給17万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、住民税${yen(r.residentTax / 12)}です。所得税は令和8年分の基礎控除（104万円）で課税所得が0円になるため、かかりません（当サイト試算・年末調整後）。`,
  },
  {
    q: "月給17万円で所得税がかからないのはなぜですか？",
    a: `年収204万円の給与所得は130万円（給与所得控除74万円）で、社会保険料控除（年${yen(r.social)}）と令和8年分の所得税の基礎控除104万円を差し引くと課税所得が0円になります（当サイト試算）。独身・40歳未満・賞与なしの前提では、所得税がかかり始めるのは月給${(taxStart / 10000).toFixed(1)}万円からです。住民税の基礎控除は43万円のままのため、住民税はかかります。`,
  },
  {
    q: "月給17万円で40年働くと年金はいくらもらえますか？",
    a: `日本年金機構の計算式（平均標準報酬額×5.481/1000×加入月数）で、標準報酬月額17万円のまま厚生年金に40年（480か月）加入した場合、老齢厚生年金（報酬比例部分）は年${yen(p17.h)}です。老齢基礎年金の満額（令和8年度 年${yen(BASIC_FULL)}）と合わせて年${yen(p17.total)}、月約${(p17.total / 12 / 10000).toFixed(1)}万円が目安です（当サイト計算・再評価や賞与は考慮していません）。`,
  },
  {
    q: "月給16.5万円や17.5万円で手取りが逆転するのはなぜですか？",
    a: `報酬月額16万5千円以上17万5千円未満は標準報酬月額17万円、17万5千円以上18万5千円未満は18万円の区分です（健康保険法 第40条）。月給17.4万円から17.5万円に上がると、社会保険料が月${yen((t(175000).social - t(174000).social) / 12)}増え、手取りは月${yen(t(174000).netMonthly - t(175000).netMonthly)}少なくなります（当サイト試算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-17man-tedori/"
      annual={MONTHLY * 12}
      crumb="月給17万円の手取り"
      h1="月給17万円の手取りは約14.0万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月給17万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約14.0万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、住民税が月{yen(r.residentTax / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。所得税は0円です。
          </p>
          <p className="mt-2">
            差し引かれる額のうち最も大きいのは厚生年金保険料（月{yen(r.pension / 12)}）です。この保険料は将来の老齢厚生年金の額に反映されるため、下の章で40年加入した場合の年金額の目安も計算しています。
            賞与がない場合の年収は204万円です。以下の内訳・比較表は年収換算（204万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月給15万〜18万円の手取り（早見表）"
      compare={[150000, 160000, 170000, 180000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月給</th>
                  <th className="p-3 text-right">標準報酬月額</th>
                  <th className="p-3 text-right">社会保険料（月額）</th>
                  <th className="p-3 text-right">所得税（月額）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.social / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.incomeTax / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月給ごとの標準報酬月額・社会保険料・所得税・手取り月額です（当サイト試算・40歳未満・賞与なし・所得税は年末調整後の年額を12等分）。
            月給16.5万円と17.5万円で標準報酬月額の区分が1つずつ上がり、その直前の金額より手取りが少なくなります。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-16man-tedori/", label: "月給16万円の手取り" },
        { href: "/knowledge/gesshu-18man-tedori/", label: "月給18万円の手取り" },
        { href: "/knowledge/gesshu-15man-tedori/", label: "月収15万円の手取り" },
        { href: "/knowledge/tedori-gesshu-17man/", label: "手取り17万円の額面" },
        { href: "/knowledge/tedori-200man/", label: "年収200万円の手取り" },
        { href: "/knowledge/tedori-280man/", label: "年収280万円の手取り" },
        { href: "/knowledge/tedori-14man-hitorigurashi/", label: "手取り14万円の一人暮らし" },
      ]}
    >
      <h2>月給16.4万円・17.4万円と、その次の金額で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与そのものではなく「標準報酬月額」に料率を掛けて計算します（
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
        報酬月額15万5千円以上16万5千円未満は16万円、16万5千円以上17万5千円未満は17万円、17万5千円以上18万5千円未満は18万円です。月給17万円は17万円の区分のちょうど中ほどにあります。
      </p>
      <p className="mt-2 mb-10">
        月給16.4万円から16.5万円に上がると手取りは月{yen(t(164000).netMonthly - t(165000).netMonthly)}、月給17.4万円から17.5万円に上がると月{yen(t(174000).netMonthly - t(175000).netMonthly)}減ります（当サイト試算）。
        月給17.4万円では所得税（年末調整後）が月{yen(t(174000).incomeTax / 12)}かかり始めますが、17.5万円では社会保険料が増えて課税所得が下がるため、所得税は月{yen(t(175000).incomeTax / 12)}です。
        標準報酬月額は原則として4月〜6月の報酬の平均で決まり、残業代や通勤手当も含まれます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>）。
      </p>

      <h2>月給17万円で厚生年金に40年加入した場合の年金額（目安）</h2>
      <p>
        老齢厚生年金の報酬比例部分は、平成15年4月以降の加入期間について「平均標準報酬額×5.481/1000×加入月数」で計算します。老齢基礎年金は、20歳から60歳までの40年間保険料を納めた場合の満額が令和8年度で年{yen(BASIC_FULL)}（月額70,608円）です（
        <a href={PENSION_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「老齢年金ガイド 令和8年度版」</a>）。
        標準報酬月額が40年間変わらないと仮定して、月給ごとに計算しました。
      </p>
      <div className="overflow-x-auto mb-4 mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面の月給（標準報酬月額）</th>
              <th className="p-3 text-right">本人負担の厚生年金保険料（40年分）</th>
              <th className="p-3 text-right">老齢厚生年金（年額）</th>
              <th className="p-3 text-right rounded-tr-lg">老齢基礎年金と合わせた年額（月額）</th>
            </tr>
          </thead>
          <tbody>
            {pensionRows.map((x) => (
              <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">
                  {(x.m / 10000).toLocaleString("ja-JP")}万円<span className="block text-xs text-text-muted">標準報酬月額{(x.g / 10000).toLocaleString("ja-JP")}万円</span>
                </td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.paid)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.h)}</td>
                <td className="p-3 text-right whitespace-nowrap">
                  {yen(x.total)}
                  <span className="block text-xs text-text-muted">月約{(x.total / 12 / 10000).toFixed(1)}万円</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト計算。厚生年金に480か月加入し、標準報酬月額が一定・賞与なしの場合。実際の年金額は、過去の標準報酬を現在の水準に置き換える再評価、加入期間、生年月日、繰上げ・繰下げなどで変わります。保険料は令和8年度の厚生年金保険料率18.3%の折半額で計算しています。{CHECKED}確認。
      </p>
      <p className="mb-10">
        標準報酬月額17万円のまま40年加入した場合、老齢厚生年金は年{yen(p17.h)}で、老齢基礎年金と合わせると月約{(p17.total / 12 / 10000).toFixed(1)}万円です。
        月給が3万円高い20万円では老齢厚生年金が年{yen(pensionRows[1].h - p17.h)}多くなり、月給30万円では年{yen(pensionRows[3].h - p17.h)}多くなります。
        毎月の手取りだけでなく将来の年金にも差が出るため、月給を上げる転職を考える場合は<Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>や
        <Link href="/type/inexperienced/" className="text-teal font-bold hover:underline">未経験歓迎の求人に強い転職エージェント</Link>も参考にしてください。
        自分の加入記録と見込み額は、ねんきん定期便やねんきんネットで確認できます。
      </p>
    </TakeHomePage>
  );
}
