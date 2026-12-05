import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-25man-tedori/" },
  title: "月給25万円の手取りは約20.0万円【2026年・令和8年の税制で試算】24.9万円より手取りが少ない理由・学歴別の初任給との比較",
  description:
    "額面の月給25万円の手取りを令和8年分の税制と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満・賞与なしで月約20.0万円（約80.0%）です。月給24.9万円より手取りが少なくなる理由と、令和7年の学歴別の初任給の手取りも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月給25万円の手取りは約20.0万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月給25万円の手取りと内訳、学歴別の初任給との比較を試算しています。",
  },
};

const MONTHLY = 250000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const lo = calcTakeHome(249000 * 12);
const rec = calcTakeHome(251800 * 12);
const firstYear = (r.net + r.residentTax) / 12;
const table = [240000, 245000, 249000, 250000, 251800, 255000, 260000, 269000, 270000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 厚生労働省「令和7年 賃金構造基本統計調査 結果の概況」第10表 新規学卒者の学歴別賃金（男女計・千円）
const GRAD_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/10.pdf";
const GRAD_CHECKED = "2026年12月5日";
const grads = [
  { k: "高校", v: 207.3, chg: 5.0 },
  { k: "専門学校", v: 230.7, chg: 3.5 },
  { k: "高専・短大", v: 235.5, chg: 5.2 },
  { k: "大学", v: 262.3, chg: 5.6 },
  { k: "大学院", v: 299.0, chg: 4.0 },
].map((g) => ({ ...g, r: calcTakeHome(g.v * 1000 * 12) }));

const faq = [
  {
    q: "月給25万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月給25万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月給25万円は初任給として高いほうですか？",
    a: "厚生労働省「令和7年 賃金構造基本統計調査」の新規学卒者の賃金（男女計）は、高校207.3千円、専門学校230.7千円、高専・短大235.5千円、大学262.3千円、大学院299.0千円です。月給25万円は高校・専門学校・高専・短大卒の平均を上回り、大学卒の平均を1万2,300円下回る水準です。",
  },
  {
    q: "月給24万円台から25万円に上がると手取りは増えますか？",
    a: `月給24.9万円の手取りは月${yen(lo.netMonthly)}、25万円は月${yen(r.netMonthly)}で、25万円のほうが${yen(lo.netMonthly - r.netMonthly)}少なくなります（当サイト試算）。報酬月額25万円から標準報酬月額が24万円から26万円に上がるためで、月給25.18万円以上で24.9万円の手取りを上回ります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-25man-tedori/"
      annual={MONTHLY * 12}
      crumb="月給25万円の手取り"
      h1="月給25万円の手取りは約20.0万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月給25万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約20.0万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月給25万円は、社会保険料の標準報酬月額が26万円の区分に上がる最初の金額で、月給24.9万円より手取りが月{yen(lo.netMonthly - r.netMonthly)}少なくなります。
            賞与がない場合の年収は300万円です。以下の内訳・比較表は年収換算（300万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月給23万〜27万円の手取り（早見表）"
      compare={[230000, 240000, 250000, 260000, 270000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月給</th>
                  <th className="p-3 text-right">標準報酬月額</th>
                  <th className="p-3 text-right">社会保険料（月額）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.social / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月給ごとの標準報酬月額・社会保険料・手取り月額です（当サイト試算・40歳未満・賞与なし）。
            月給24.9万円と25万円、26.9万円と27万円の間で標準報酬月額の区分が上がり、手取りがそれぞれ逆転しています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-24man-tedori/", label: "月給24万円の手取り" },
        { href: "/knowledge/gesshu-26man-tedori/", label: "月給26万円の手取り" },
        { href: "/knowledge/tedori-300man/", label: "年収300万円の手取り" },
        { href: "/knowledge/salary-25sai/", label: "25歳の平均年収" },
        { href: "/knowledge/daisotsu-nenshu/", label: "大卒の平均年収" },
        { href: "/knowledge/gesshu-75man-tedori/", label: "月収75万円の手取り" },
        { href: "/knowledge/annual-holidays-130/", label: "年間休日130日の水準" },
      ]}
    >
      <h2>月給25万円が24.9万円より手取りが少ない理由</h2>
      <p>
        健康保険と厚生年金の保険料は、月給を区分に当てはめた「標準報酬月額」で決まります。報酬月額23万円以上25万円未満は24万円、25万円以上27万円未満は26万円の区分です（健康保険法 第40条・
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/20200825.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構 厚生年金保険料額表</a>）。
        月給25万円は26万円の区分の下限にあたるため、月給24.9万円より社会保険料が月{yen((r.social - lo.social) / 12)}多くなります（当サイト試算）。
      </p>
      <p className="mb-10">
        当サイトの試算では、月給25万円の手取りが24.9万円の手取り（月{yen(lo.netMonthly)}）を上回るのは月給25.18万円（手取り月{yen(rec.netMonthly)}）からです。
        昇給で月給が24万円台から25万円台前半に上がる場合は、手取りがほとんど増えないか、わずかに減ることがあります。
        ただし、標準報酬月額は原則として4月〜6月の報酬（残業代・通勤手当を含む）の平均で決まるため、基本給が25万円でも実際の区分は手当や残業代によって変わります（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>）。
        保険料が増えた分は、将来の厚生年金の額や傷病手当金の計算にも反映されます。
      </p>

      <h2>学歴別の初任給と手取り（令和7年）</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の新規学卒者の賃金（所定内給与額・男女計）に、同じ前提（東京都・協会けんぽ・40歳未満・賞与なし）で手取りを当てはめると次のとおりです。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">学歴</th>
              <th className="p-3 text-right">初任給（令和7年）</th>
              <th className="p-3 text-right">対前年増減率</th>
              <th className="p-3 text-right">標準報酬月額</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（月額・2年目以降）</th>
            </tr>
          </thead>
          <tbody>
            {grads.map((g) => (
              <tr key={g.k} className="border-b border-gray-100">
                <td className="p-3">{g.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{g.v.toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">+{g.chg.toFixed(1)}%</td>
                <td className="p-3 text-right whitespace-nowrap">{(g.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(g.r.netMonthly)}</td>
              </tr>
            ))}
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">（参考）月給25万円</td>
              <td className="p-3 text-right whitespace-nowrap">250.0千円</td>
              <td className="p-3 text-right">—</td>
              <td className="p-3 text-right whitespace-nowrap">{(r.grade / 10000).toLocaleString("ja-JP")}万円</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※初任給の出典：<a href={GRAD_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和7年 賃金構造基本統計調査 結果の概況」第10表 新規学卒者の性、学歴別賃金</a>（{GRAD_CHECKED}確認）。手取りは当サイト試算で、住民税は前年も同じ給与だった場合の額です。
      </p>
      <p className="mb-10">
        月給25万円は、高専・短大卒の初任給（235.5千円）を1万4,500円、高校卒（207.3千円）を4万2,700円上回り、大学卒（262.3千円）を1万2,300円下回ります。
        大学卒の初任給（262.3千円）と月給25万円はどちらも標準報酬月額26万円の区分のため社会保険料はほぼ同じで、手取りの差は月{yen(grads[3].r.netMonthly - r.netMonthly)}です（当サイト試算）。
        20代の平均の水準は<Link href="/knowledge/salary-25sai/" className="text-teal font-bold hover:underline">25歳の平均年収</Link>にまとめています。
      </p>

      <h3>入社1年目と2年目の手取りの違い</h3>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">時期</th>
              <th className="p-3 text-right">住民税（月額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（月額の目安）</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">前年の所得がない場合（新卒1年目など）</td>
              <td className="p-3 text-right whitespace-nowrap">0円</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(firstYear)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">前年も月給25万円の場合（6月以降）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれます（総務省 個人住民税）。新卒1年目は住民税がかからないため手取りは月{yen(firstYear)}程度ですが、2年目の6月から住民税が月{yen(r.residentTax / 12)}程度差し引かれ、昇給がなければ手取りが減ります。
        月給25万円前後から年収を上げたい場合は、<Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link>も参考にしてください。
      </p>
    </TakeHomePage>
  );
}
