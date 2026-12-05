import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, shareAbove, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-gesshu-25man/" },
  title: "手取り25万円の年収は約378万円・額面月約31.5万円【2026年・令和8年の税制で試算】",
  description:
    "手取り25万円に必要な額面と年収を、令和8年分の税制と協会けんぽ東京支部の令和8年度料率で逆算しました。独身・40歳未満・賞与なしで月約31.5万円、年収約378万円です。賞与がある場合の年収と、額面30.9万円と31万円で手取りが逆転する境目も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り25万円の年収は約378万円・額面月約31.5万円【2026年】",
    description: "令和8年の税制・保険料率で、手取り25万円に必要な額面月給と年収を逆算しています。",
  },
};

const MONTHLY = 315000;
const MONTHLY_OVER40 = 318000;
const CHECKED = "2026年12月6日";
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const o2 = calcTakeHome(MONTHLY_OVER40 * 12, true);
const table = [
  { t: 230000, m: 287000 },
  { t: 240000, m: 301000 },
  { t: 250000, m: 315000 },
  { t: 260000, m: 326000 },
  { t: 270000, m: 341000 },
].map((x) => ({ ...x, r: calcTakeHome(x.m * 12) }));
// 標準報酬月額の区分（報酬月額29万円以上31万円未満＝30万円、31万円以上33万円未満＝32万円）の境目
const edge = [309000, 310000, 312000, 315000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
// 賞与の月数ごとの額面年収（月給31.5万円の場合の単純計算）
const bonus = [0, 2, 3, 4].map((k) => ({ k, y: MONTHLY * (12 + k) }));

const faq = [
  {
    q: "手取り25万円の年収はいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}（年収${yen(MONTHLY * 12)}）のとき、手取りは月${yen(r.netMonthly)}です（当サイト試算）。賞与が年2か月分ある場合の額面年収は${yen(bonus[1].y)}です。`,
  },
  {
    q: "手取り25万円から引かれているものは何ですか？",
    a: `額面月給${yen(MONTHLY)}の場合、月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}が差し引かれます（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "40歳以上で手取り25万円にするには額面がいくら必要ですか？",
    a: `40歳から介護保険料が加わるため、同じ額面月給${yen(MONTHLY)}でも手取りは月${yen(o.netMonthly)}になります。手取り25万円以上にするには、額面月給${yen(MONTHLY_OVER40)}（年収${yen(MONTHLY_OVER40 * 12)}）が目安で、このときの手取りは月${yen(o2.netMonthly)}です（当サイト試算）。`,
  },
  {
    q: "手取り25万円の年収は全体のどのくらいですか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した給与所得者のうち年収300万円超の人は${shareAbove(300)}、400万円超の人は${shareAbove(400)}です。賞与なしで手取り25万円となる年収378万円は、この2つの区分の間にあたります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-gesshu-25man/"
      annual={MONTHLY * 12}
      crumb="手取り25万円の年収"
      h1="手取り25万円の年収は約378万円・額面月約31.5万円【2026年】"
      lead={
        <>
          <p>
            手取り25万円に必要な額面は、<strong>月{man(MONTHLY)}（年収{man(MONTHLY * 12)}）</strong>が目安です（40歳未満・賞与なし）。
            額面月給{yen(MONTHLY)}の手取りは月{yen(r.netMonthly)}で、社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれます。
          </p>
          <p className="mt-2">
            額面月給を1,000円刻みで計算し、手取りが25万円以上になる最小の月給を求めました。額面の{pct(r.rate)}が手元に残る計算です。賞与がある場合の年収は下の表にまとめています。
          </p>
        </>
      }
      compareHeading="手取り23万〜27万円に必要な額面（早見表）"
      compare={table.map((x) => x.m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">手取り（月額）</th>
                  <th className="p-3 text-right">必要な額面月給</th>
                  <th className="p-3 text-right">年収換算（賞与なし）</th>
                  <th className="p-3 text-right rounded-tr-lg">試算の手取り</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.t} className={`border-b border-gray-100 ${x.t === 250000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.t / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.m)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.m * 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の手取りの比較、2つ目の表は手取りの月額から逆算した額面月給です。手取りを1万円増やすのに必要な額面は、手取り24万円から25万円では{yen(table[2].m - table[1].m)}、25万円から26万円では{yen(table[3].m - table[2].m)}です（当サイト試算・40歳未満）。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-gesshu-22man/", label: "手取り22万円の額面" },
        { href: "/knowledge/tedori-gesshu-26man/", label: "手取り26万円の額面" },
        { href: "/knowledge/tedori-gesshu-30man/", label: "手取り30万円の額面" },
        { href: "/knowledge/gesshu-25man-tedori/", label: "月給25万円の手取り" },
        { href: "/knowledge/tedori-380man/", label: "年収380万円の手取り" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/knowledge/tedori-1400man/", label: "年収1400万円の手取り" },
      ]}
    >
      <h2>賞与がある場合の手取り25万円の年収</h2>
      <p>
        求人票や源泉徴収票の年収は、月給の12か月分に賞与を加えた額面の金額です。毎月の手取りが25万円（額面月給{yen(MONTHLY)}）で賞与がある場合、額面年収は次のとおりです。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">賞与（年間）</th>
              <th className="p-3 text-right">賞与の額面</th>
              <th className="p-3 text-right rounded-tr-lg">額面年収</th>
            </tr>
          </thead>
          <tbody>
            {bonus.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k === 0 ? "なし" : `月給の${x.k}か月分`}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(MONTHLY * x.k)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.y)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※額面月給{yen(MONTHLY)}×（12か月＋賞与の月数）の単純計算です。賞与からも社会保険料と所得税が差し引かれるため、賞与の手取りは額面より少なくなります。また、年収が増えると住民税が上がるため、翌年度の毎月の手取りは25万円をやや下回ります。
      </p>
      <p className="mb-10">
        「手取り25万円」が月給だけの話か、賞与を含めた年収を12で割った金額かによって、必要な年収は約378万円から約504万円まで変わります。転職の条件を比べるときは、提示年収に含まれる賞与の月数と、賞与が業績連動か固定かを確認しておくと、毎月の手取りを見誤りにくくなります。
      </p>

      <h2>額面月給30.9万円と31万円で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与ではなく「標準報酬月額」に料率を掛けて計算します。
        報酬月額29万円以上31万円未満の標準報酬月額は30万円、31万円以上33万円未満は32万円です（健康保険法 第40条）。
        手取り25万円に必要な額面31.5万円は、32万円の区分に入ったばかりの位置にあります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面月給</th>
              <th className="p-3 text-right">標準報酬月額</th>
              <th className="p-3 text-right">社会保険料（月額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
            </tr>
          </thead>
          <tbody>
            {edge.map((x) => (
              <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{yen(x.m)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.grade)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.social / 12)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        当サイトの試算では、額面月給30.9万円から31万円に上がると、社会保険料が月{yen((edge[1].r.social - edge[0].r.social) / 12)}増え、手取りは月{yen(edge[0].r.netMonthly - edge[1].r.netMonthly)}減ります。
        額面月給30.9万円の手取り（{yen(edge[0].r.netMonthly)}）を上回るのは、額面月給31.2万円（手取り{yen(edge[2].r.netMonthly)}）からです。
        標準報酬月額は原則として4月〜6月の報酬の平均で決まり、その年の9月から1年間適用されます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>：{CHECKED}確認）。
        残業代や通勤手当も報酬月額に含まれるため、基本給が30万円台前半でも4〜6月の残業が多いと32万円の区分になる場合があります。
        年収アップの実績を公表している転職エージェントは
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>
    </TakeHomePage>
  );
}
