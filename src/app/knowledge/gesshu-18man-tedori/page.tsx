import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED } from "@/data/shokushu-r7";

const MONTHLY = 180000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
// 標準報酬月額の区分：報酬月額17.5万円以上18.5万円未満＝18万円、18.5万円以上19.5万円未満＝19万円（健康保険法 第40条）
const b0 = calcTakeHome(184000 * 12);
const b1 = calcTakeHome(185000 * 12);
const recover = (() => {
  for (let m = 186000; m < 200000; m += 1000) if (calcTakeHome(m * 12).netMonthly > b0.netMonthly) return m;
  return 0;
})();
const firstYear = (r.net + r.residentTax) / 12;
const table = [170000, 175000, 180000, 184000, 185000, 186000, 190000, 200000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);

// 厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表：20〜24歳の所定内給与額（男女計）
const young = SHOKUSHU.filter((x) => x.a2024);
const low10 = [...young].sort((p, q) => p.a2024![0] - q.a2024![0]).slice(0, 10);
const under185 = young.filter((x) => x.a2024![0] < 185).length;
const under200 = young.filter((x) => x.a2024![0] < 200).length;
const SHOKUSHU_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120";

// 厚生労働省「令和8年度 地域別最低賃金 全国一覧」（答申された改定額）
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const MW_CHECKED = "2026年11月25日";
const MW = [
  { l: "東京都", v: 1280 },
  { l: "大阪府", v: 1231 },
  { l: "全国加重平均", v: 1177 },
];
// 1か月の所定労働時間数＝1日の所定労働時間数×年間総労働日数÷12（厚生労働省 最低賃金に関するセルフチェックシート）
const monthHours = (daily: number, holidays: number) => (daily * (365 - holidays)) / 12;
const mwMonthly = (mw: number, daily: number, holidays: number) => Math.ceil(mw * monthHours(daily, holidays));
const PATTERNS = [
  { daily: 8, holidays: 105 },
  { daily: 8, holidays: 120 },
  { daily: 8, holidays: 125 },
  { daily: 7, holidays: 120 },
];

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-18man-tedori/" },
  title: `月給18万円の手取りは${NET}【2026年・令和8年の税制で試算】18.5万円で手取りが減る境目と最低賃金で働いた場合の月給との比較`,
  description: `額面の月給18万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}です。月給18.5万円で手取りが減る境目、最低賃金で働いた場合の月給、20〜24歳の平均月給が低い職種を掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月給18万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月給18万円の手取りと内訳、標準報酬月額の境目、最低賃金との比較を試算しています。",
  },
};

const faq = [
  {
    q: "月給18万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月給18万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月給18.4万円と18.5万円で手取りはどのくらい違いますか？",
    a: `報酬月額17.5万円以上18.5万円未満は標準報酬月額18万円、18.5万円以上19.5万円未満は19万円の区分です（健康保険法 第40条）。月給18.5万円は月給18.4万円より社会保険料が月${yen((b1.social - b0.social) / 12)}増え、手取りが月${yen(b0.netMonthly - b1.netMonthly)}少なくなります。18.4万円の手取りを上回るのは月給${(recover / 10000).toFixed(1)}万円からです（当サイト試算）。`,
  },
  {
    q: "月給18万円は最低賃金を下回りませんか？",
    a: `1日8時間・年間休日120日の場合、令和8年度の東京都の最低賃金（1,280円）で働いた月給は${yen(mwMonthly(1280, 8, 120))}、全国加重平均（1,177円）でも${yen(mwMonthly(1177, 8, 120))}です（当サイト計算）。この条件で手当を除いた月給が18万円の場合、最低賃金を下回る可能性があります。最低賃金と比べる月給からは、残業代・賞与・精皆勤手当・通勤手当・家族手当などを除きます。`,
  },
  {
    q: "20代前半で平均月給が18万円台の職種はありますか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種別の所定内給与額（20〜24歳・男女計）で、18.5万円未満は${young.length}職種中${under185}職種（${low10[0].k}：${low10[0].a2024![0].toFixed(1)}千円）だけです。20万円未満も${under200}職種で、20〜24歳の平均でも月給18万円を上回る職種がほとんどです。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-18man-tedori/"
      annual={MONTHLY * 12}
      crumb="月給18万円の手取り"
      h1={`月給18万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月給18万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>が目安です（賞与なし・独身・東京都・協会けんぽ）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月給18万円は標準報酬月額18万円の区分（17.5万円以上18.5万円未満）にあり、<strong>月給18.5万円に上がると月給18.4万円より手取りが月{yen(b0.netMonthly - b1.netMonthly)}減ります</strong>。
            また、1日8時間・年間休日120日の条件では、東京都・大阪府・全国加重平均のいずれの最低賃金で計算した月給も18万円を上回ります。賞与がない場合の年収は216万円です。以下の内訳・比較表は年収換算（216万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月給17万〜20万円の手取り（早見表）"
      compare={[170000, 180000, 190000, 200000].map((m) => m * 12)}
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
            月給17.4万円と17.5万円、18.4万円と18.5万円の間でそれぞれ標準報酬月額が1段階上がり、手取りが逆転しています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-16man-tedori/", label: "月給16万円の手取り" },
        { href: "/knowledge/gesshu-19man-tedori/", label: "月給19万円の手取り" },
        { href: "/knowledge/gesshu-20man-tedori/", label: "月給20万円の手取り" },
        { href: "/knowledge/tedori-gesshu-18man/", label: "手取り18万円の額面" },
        { href: "/knowledge/tedori-200man/", label: "年収200万円の手取り" },
        { href: "/knowledge/gesshu-41man-tedori/", label: "月収41万円の手取り" },
      ]}
    >
      <h2>月給18.4万円と18.5万円で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与そのものではなく「標準報酬月額」に料率を掛けて計算します（健康保険法 第40条）。
        報酬月額17.5万円以上18.5万円未満は標準報酬月額18万円、18.5万円以上19.5万円未満は19万円です。月給18万円は18万円の区分の上限まで5,000円の位置にあります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">項目（月額）</th>
              <th className="p-3 text-right">月給18万円</th>
              <th className="p-3 text-right">月給18.4万円</th>
              <th className="p-3 text-right rounded-tr-lg">月給18.5万円</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">標準報酬月額</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.grade)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b0.grade)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b1.grade)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">社会保険料</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.social / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b0.social / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b1.social / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">所得税＋住民税</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((r.incomeTax + r.residentTax) / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((b0.incomeTax + b0.residentTax) / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((b1.incomeTax + b1.residentTax) / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">手取り</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b0.netMonthly)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b1.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        当サイトの試算では、月給18.4万円の手取りを上回るのは月給{(recover / 10000).toFixed(1)}万円からです。
        標準報酬月額は、原則として4月〜6月の報酬の平均で決まり、その年の9月から1年間適用されます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>：2026年11月25日確認）。
        基本給が18万円でも、4月〜6月の残業代や通勤手当を含めた平均が18.5万円以上になると19万円の区分になります。
        なお、厚生年金保険料は将来の年金額の計算にも使われるため、手取りだけで損得を判断できない点にご注意ください。
      </p>

      <h2>最低賃金で働いた場合の月給と比べると</h2>
      <p>
        月給制の場合、最低賃金を満たしているかは「月給÷1か月の所定労働時間数」で求めた時給で判断し、1か月の所定労働時間数は「1日の所定労働時間数×年間総労働日数÷12」で計算します（
        <a href="https://www.mhlw.go.jp/content/11200000/001753408.xlsx" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「最低賃金に関するセルフチェックシート」</a>）。
        この式を逆に使い、令和8年度の最低賃金ちょうどで働いた場合の月給を勤務条件別に計算しました（2026年・365日・1円未満切り上げ・当サイト計算）。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">勤務条件</th>
              {MW.map((m, i) => (
                <th key={m.l} className={`p-3 text-right ${i === MW.length - 1 ? "rounded-tr-lg" : ""}`}>{m.l}（{m.v.toLocaleString("ja-JP")}円）</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PATTERNS.map((p) => (
              <tr key={`${p.daily}-${p.holidays}`} className="border-b border-gray-100">
                <td className="p-3">1日{p.daily}時間・年間休日{p.holidays}日（月{monthHours(p.daily, p.holidays).toFixed(1)}時間）</td>
                {MW.map((m) => {
                  const v = mwMonthly(m.v, p.daily, p.holidays);
                  return (
                    <td key={m.l} className={`p-3 text-right whitespace-nowrap ${v > MONTHLY ? "font-bold text-navy" : ""}`}>{yen(v)}</td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※最低賃金：<a href={MW_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和8年度 地域別最低賃金 全国一覧」</a>（{MW_CHECKED}確認）。都道府県ごとに発効日が異なります。太字は月給18万円を上回る欄です。
      </p>
      <p className="mb-10">
        1日8時間勤務では、年間休日105日〜125日のどの条件でも、東京都・大阪府・全国加重平均の最低賃金で計算した月給が18万円を上回ります。1日7時間・年間休日120日でも、東京都では{yen(mwMonthly(1280, 7, 120))}です。
        このため、フルタイムの求人で手当を除いた月給が18万円の場合は、所定労働時間と勤務地の最低賃金を確認する必要があります。最低賃金と比べる月給からは、臨時の賃金・賞与・残業代・精皆勤手当・通勤手当・家族手当を除きます（
        <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/chingin/newpage_43898.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「最低賃金の対象となる賃金」</a>）。
        なお、最低賃金が低い県や、1日の所定労働時間が短い職場では、月給18万円でも最低賃金を満たす場合があります。
      </p>

      <h2>20〜24歳の平均月給が低い10職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）で、20〜24歳（男女計）の値が低い順に10職種を並べました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種（20〜24歳）</th>
              <th className="p-3 text-right">所定内給与額</th>
              <th className="p-3 text-right rounded-tr-lg">年間賞与など</th>
            </tr>
          </thead>
          <tbody>
            {low10.map((x) => (
              <tr key={x.k} className={`border-b border-gray-100 ${x.a2024![0] < 185 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2024![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2024![1].toFixed(1)}千円</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※出典：<a href={SHOKUSHU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和7年 賃金構造基本統計調査（職種）第5表（年齢階級別）</a>（{SHOKUSHU_CHECKED}取得）。一般労働者・産業計・企業規模10人以上・男女計。年間賞与などは令和6年1年間の額。20〜24歳に該当者がいる{young.length}職種が対象です。
      </p>
      <p className="mb-10">
        20〜24歳で所定内給与額が18.5万円未満（標準報酬月額18万円以下の水準）の職種は、{young.length}職種中{under185}職種だけでした。20万円未満まで広げても{under200}職種です。
        月給18万円は、20代前半の職種別平均と比べても低めの水準といえます。ただし、所定内給与額は労働者数で平均した値で、地域や企業規模によって差があります。
        月給を上げたい20代の方は<Link href="/type/second-new-grad/" className="text-teal font-bold hover:underline">第二新卒向けの転職エージェント</Link>、年収アップの実績を公表している転職エージェントは
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。自分で求人を検索して応募する転職サイトの例は<Link href="/review/rikunabi-next/" className="text-teal font-bold hover:underline">リクナビNEXTの評判</Link>で確認できます。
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
              <td className="p-3">入社1年目（前年の所得なし）</td>
              <td className="p-3 text-right whitespace-nowrap">0円</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(firstYear)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">2年目の6月以降（前年も月給18万円）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれるため（総務省 個人住民税）、前年に所得がない状態で月給18万円の仕事に就いた場合、2年目の6月から手取りが月{yen(firstYear - r.netMonthly)}少なくなります。
        転職の場合は前年の勤め先の所得で住民税がかかるため、この差は生じません。
      </p>
    </TakeHomePage>
  );
}
