import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, shareAbove, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-gesshu-23man/" },
  title: "手取り23万円の年収は約344.4万円（額面月約28.7万円）・勤続年数別の平均賃金との比較【2026年・令和8年の税制で試算】",
  description:
    "手取り23万円に必要な額面と年収を、令和8年分の税制と協会けんぽ東京支部の令和8年度料率で逆算しました。独身・40歳未満・賞与なしで月約28.7万円、年収約344.4万円です。額面28.9万円と29万円で手取りが逆転する境目と、令和7年賃金構造基本統計調査の勤続年数別の平均賃金から計算した手取りも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り23万円の年収は約344.4万円（額面月約28.7万円）【2026年】",
    description: "令和8年の税制・保険料率で、手取り23万円に必要な額面月給と年収を逆算しています。",
  },
};

const CHECKED = "2026年12月13日";
const MONTHLY = 287000;
const r = calcTakeHome(MONTHLY * 12);
const OVER40_MONTHLY = 289000;
const o = calcTakeHome(OVER40_MONTHLY * 12, true);
const table = [
  { t: 210000, m: 262000 },
  { t: 220000, m: 276000 },
  { t: 230000, m: 287000 },
  { t: 240000, m: 301000 },
  { t: 250000, m: 315000 },
].map((x) => ({ ...x, r: calcTakeHome(x.m * 12) }));
// 標準報酬月額の区分（報酬月額27万円以上29万円未満＝28万円、29万円以上31万円未満＝30万円）の境目
const edge = [287000, 289000, 290000, 291000, 292000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 厚生労働省「令和7年 賃金構造基本統計調査 結果の概況」第7表 勤続年数階級、性別賃金（企業規模計・千円）
const KINZOKU = ["0年", "1〜2年", "3〜4年", "5〜9年", "10〜14年"];
const tenure = [
  { k: "男女計", v: [274.5, 285.3, 297.0, 312.5, 333.6] },
  { k: "男性", v: [294.0, 305.8, 320.2, 338.3, 362.8] },
  { k: "女性", v: [252.0, 259.6, 266.8, 276.6, 285.8] },
].map((x) => ({ ...x, net: x.v.map((v) => calcTakeHome(Math.round(v * 1000) * 12).netMonthly) }));

const faq = [
  {
    q: "手取り23万円の年収はいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}、年収${yen(MONTHLY * 12)}が目安です。このときの手取りは月${yen(r.netMonthly)}、年${yen(r.net)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。`,
  },
  {
    q: "賞与がある場合、手取り23万円の年収はいくらになりますか？",
    a: `毎月の手取りが23万円（額面月給${yen(MONTHLY)}）で、賞与が年2か月分あれば額面の年収は${yen(MONTHLY * 14)}、年4か月分あれば${yen(MONTHLY * 16)}です（額面月給×月数の単純計算）。賞与からも社会保険料と所得税が差し引かれるため、賞与の手取りは額面より少なくなります。`,
  },
  {
    q: "手取り23万円から引かれているものは何ですか？",
    a: `額面月給${yen(MONTHLY)}の場合、月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}が差し引かれます（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "40歳以上で手取り23万円にするには額面がいくら必要ですか？",
    a: `40歳から介護保険料が加わるため、手取り23万円以上にするには額面月給${yen(OVER40_MONTHLY)}（年収${yen(OVER40_MONTHLY * 12)}）が目安です。このときの手取りは月${yen(o.netMonthly)}です（当サイト試算）。`,
  },
  {
    q: "年収344.4万円は全体のどのくらいですか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した給与所得者のうち年収300万円超の人は${shareAbove(300)}、400万円超の人は${shareAbove(400)}です。賞与なしで手取り23万円となる年収344.4万円は、300万円超400万円以下の区分にあたります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-gesshu-23man/"
      annual={MONTHLY * 12}
      crumb="手取り23万円の年収"
      h1="手取り23万円の年収は約344.4万円（額面月約28.7万円）【2026年】"
      lead={
        <>
          <p>
            手取り23万円に必要な額面は、<strong>月{man(MONTHLY)}（年収{man(MONTHLY * 12)}）</strong>が目安です（40歳未満・賞与なし）。
            額面月給{yen(MONTHLY)}の手取りは月{yen(r.netMonthly)}で、社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれます。
          </p>
          <p className="mt-2">
            額面月給を1,000円刻みで計算し、手取りが23万円以上になる最小の月給を求めました。令和7年の賃金構造基本統計調査では、勤続1〜2年の平均賃金（男女計・月285.3千円）とほぼ同じ水準です。
          </p>
        </>
      }
      compareHeading="手取り21万〜25万円に必要な額面（早見表）"
      compare={table.map((x) => x.m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">手取り（月額）</th>
                  <th className="p-3 text-right">必要な額面月給</th>
                  <th className="p-3 text-right">年収換算</th>
                  <th className="p-3 text-right rounded-tr-lg">試算の手取り</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.t} className={`border-b border-gray-100 ${x.t === 230000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
            1つ目の表は年収換算の手取りの比較、2つ目の表は手取りの月額から逆算した額面月給です。各行が手取り21万・22万・23万・24万・25万円に対応します。
            手取りを1万円増やすのに必要な額面は、手取り22万円から23万円では{yen(table[2].m - table[1].m)}、23万円から24万円では{yen(table[3].m - table[2].m)}です（当サイト試算・40歳未満）。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-gesshu-22man/", label: "手取り22万円の額面" },
        { href: "/knowledge/tedori-gesshu-25man/", label: "手取り25万円の年収" },
        { href: "/knowledge/tedori-gesshu-20man/", label: "手取り20万円の額面" },
        { href: "/knowledge/tedori-350man/", label: "年収350万円の手取り" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
      ]}
    >
      <h2>勤続年数別の平均賃金で計算した手取り</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の勤続年数階級別の賃金（企業規模計・令和7年6月分の所定内給与額）を額面月給として、手取りを試算しました。
        所定内給与額には残業代・休日出勤手当・賞与は含まれません。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">勤続年数</th>
              {tenure.map((t, i) => (
                <th key={t.k} className={`p-3 text-right ${i === tenure.length - 1 ? "rounded-tr-lg" : ""}`}>{t.k}（賃金／手取り）</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {KINZOKU.map((k, i) => (
              <tr key={k} className={`border-b border-gray-100 ${i === 1 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{k}</td>
                {tenure.map((t) => (
                  <td key={t.k} className="p-3 text-right whitespace-nowrap">
                    {t.v[i].toFixed(1)}千円／{yen(t.net[i])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※賃金は厚生労働省「令和7年 賃金構造基本統計調査 結果の概況」第7表（一般労働者・企業規模計）。手取りは東京都・協会けんぽ・独身・40歳未満・賞与なし・その額面が12か月続く前提の当サイト試算です（{CHECKED}確認）。
      </p>
      <p className="mb-10">
        この試算では、男女計の平均賃金で手取り23万円を超えるのは勤続3〜4年（月{yen(tenure[0].net[2])}）からです。
        男性は勤続0年（月{yen(tenure[1].net[0])}）で23万円を上回る一方、女性は勤続10〜14年（月{yen(tenure[2].net[4])}）でも23万円に届きません。
        平均値は産業・企業規模・年齢の構成によって変わるため、個々の会社の給与水準とは一致しません。
      </p>

      <h2>額面月給28.9万円と29万円で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与ではなく「標準報酬月額」に料率を掛けて計算します。
        報酬月額27万円以上29万円未満の標準報酬月額は28万円、29万円以上31万円未満は30万円です（健康保険法 第40条）。
        手取り23万円に必要な額面28.7万円は、28万円の区分の上のほうにあたります。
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
      <p className="mb-6">
        当サイトの試算では、額面月給28.9万円から29万円に上がると、社会保険料が月{yen((edge[2].r.social - edge[1].r.social) / 12)}増え、手取りは月{yen(edge[1].r.netMonthly - edge[2].r.netMonthly)}減ります。
        額面29万円の手取り（{yen(edge[2].r.netMonthly)}）は、額面28.7万円の手取り（{yen(edge[0].r.netMonthly)}）を上回りますが、額面28.9万円の手取りに戻るのは額面29.2万円です。
        標準報酬月額は原則として4月〜6月の報酬の平均で決まり、その年の9月から1年間適用されます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>：{CHECKED}確認）。
        残業代や通勤手当も報酬月額に含まれるため、4〜6月の残業が多いと30万円の区分になる場合があります。
      </p>
      <p className="mb-10">
        転職で提示された月給を比べる際は、額面だけでなく賞与の月数と固定残業代の有無も確かめることをおすすめします。
        年収アップの実績を公表している転職エージェントは
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>

      <h2>出典</h2>
      <ul className="text-xs text-text-muted space-y-1 mb-10">
        <li>
          <a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/07.pdf" target="_blank" rel="noopener noreferrer" className="hover:underline">
            厚生労働省「令和7年 賃金構造基本統計調査 結果の概況」(7) 勤続年数階級別にみた賃金 第7表（{CHECKED}確認）
          </a>
        </li>
      </ul>
    </TakeHomePage>
  );
}
