import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-20man-tedori/" },
  title: "月給20万円の手取りは約16.2万円【2026年・令和8年の税制で試算】最低賃金を満たす年間休日の下限（都道府県別）",
  description:
    "額面の月給20万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月約16.2万円（約81.4%）です。令和8年度の地域別最低賃金で、月給20万円が最低賃金を満たすのに必要な年間休日の下限を都道府県別に計算しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月給20万円の手取りは約16.2万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月給20万円の手取りと内訳、最低賃金を満たす年間休日の下限を試算しています。",
  },
};

const MONTHLY = 200000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const lo = calcTakeHome(194000 * 12);
const firstYear = (r.net + r.residentTax) / 12;
const table = [180000, 190000, 194000, 195000, 200000, 209000, 210000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 厚生労働省「令和8年度 地域別最低賃金 全国一覧」（答申された改定額）
const MW_CHECKED = "2026年11月30日";
const MW = [
  { p: "東京都", v: 1280, d: "令和8年10月1日" },
  { p: "神奈川県", v: 1279, d: "令和8年10月1日" },
  { p: "大阪府", v: 1231, d: "令和8年10月1日" },
  { p: "埼玉県", v: 1196, d: "令和8年10月1日" },
  { p: "千葉県", v: 1195, d: "令和8年10月1日" },
  { p: "全国加重平均", v: 1177, d: "—" },
  { p: "北海道", v: 1131, d: "令和8年10月1日" },
  { p: "宮崎県（全国で最も低い）", v: 1085, d: "令和8年10月24日" },
];
// 1か月の所定労働時間数＝1日の所定労働時間数×年間総労働日数÷12（厚生労働省 最低賃金に関するセルフチェックシート）
// 月給÷1か月の所定労働時間数 ≧ 最低賃金 となる年間休日の下限（1日8時間・365日）
const minHolidays = (mw: number, hours = 8) => Math.ceil(365 - (MONTHLY * 12) / (hours * mw));
const hourly = (holidays: number, hours = 8) => MONTHLY / ((hours * (365 - holidays)) / 12);
const fmtH = (v: number) => `${(Math.floor(v * 10) / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}円`;
const TOKYO = MW[0].v;

// 賃金構造基本統計調査（職種）第5表：20〜24歳・労働者数1,000人（100十人）以上の職種
const YOUNG = SHOKUSHU.filter((x) => x.a2024 && x.a2024[2] >= 100);
const LOW = YOUNG.filter((x) => x.a2024![0] < 200).sort((a, b) => a.a2024![0] - b.a2024![0]);
const BAND = YOUNG.filter((x) => x.a2024![0] >= 200 && x.a2024![0] < 220);

const faq = [
  {
    q: "月給20万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月給20万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "東京都で月給20万円は最低賃金を下回りますか？",
    a: `1日8時間勤務の場合、年間休日が${minHolidays(TOKYO)}日未満だと、月給20万円の時給換算が東京都の令和8年度の最低賃金${TOKYO.toLocaleString("ja-JP")}円を下回ります（当サイト計算）。年間休日120日では時給換算${fmtH(hourly(120))}です。比較に使う月給からは、通勤手当・精皆勤手当・家族手当と残業代を除きます。`,
  },
  {
    q: "月給20万円の年収はいくらですか？",
    a: `賞与がない場合は240万円です。賞与が年2か月分（40万円）ある場合は年収280万円になります。手取りの年額は賞与なしで約${Math.round(r.net / 10000)}万円です（当サイト試算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-20man-tedori/"
      annual={MONTHLY * 12}
      crumb="月給20万円の手取り"
      h1="月給20万円の手取りは約16.2万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月給20万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約16.2万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            令和8年度の最低賃金で計算すると、東京都では1日8時間勤務・<strong>年間休日{minHolidays(TOKYO)}日未満</strong>の場合に、月給20万円が最低賃金を下回ります（当サイト計算）。
            賞与がない場合の年収は240万円です。以下の内訳・比較表は年収換算（240万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月給18万〜22万円の手取り（早見表）"
      compare={[180000, 190000, 200000, 210000, 220000].map((m) => m * 12)}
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
            月給19.5万円から20.9万円までは同じ標準報酬月額20万円の区分です。月給19.4万円（手取り{yen(lo.netMonthly)}）から19.5万円に上がると区分が変わり、手取りがわずかに減ります。
            21万円の境目は<Link href="/knowledge/gesshu-21man-tedori/" className="text-teal font-bold hover:underline">月給21万円の手取り</Link>で解説しています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-19man-tedori/", label: "月給19万円の手取り" },
        { href: "/knowledge/gesshu-21man-tedori/", label: "月給21万円の手取り" },
        { href: "/knowledge/gesshu-22man-tedori/", label: "月給22万円の手取り" },
        { href: "/knowledge/gesshu-24man-tedori/", label: "月給24万円の手取り" },
        { href: "/knowledge/tedori-gesshu-20man/", label: "手取り20万円の額面" },
        { href: "/knowledge/annual-holidays-105/", label: "年間休日105日の水準" },
        { href: "/knowledge/annual-holidays-120/", label: "年間休日120日の水準" },
      ]}
    >
      <h2>月給20万円で最低賃金を満たす年間休日の下限（都道府県別）</h2>
      <p>
        月給制の場合、最低賃金を満たしているかは「月給÷1か月の所定労働時間数」で求めた時給で判断し、1か月の所定労働時間数は「1日の所定労働時間数×年間総労働日数÷12」で計算します（
        <a href="https://www.mhlw.go.jp/content/11200000/001753408.xlsx" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「最低賃金に関するセルフチェックシート」</a>：{MW_CHECKED}確認）。
        年間休日が少ないほど労働時間が長くなり、時給換算は下がります。1日8時間勤務・2026年（365日）の前提で、月給20万円が最低賃金以上になる年間休日の下限を計算しました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">地域</th>
              <th className="p-3 text-right">令和8年度の最低賃金</th>
              <th className="p-3 text-right">年間休日の下限</th>
              <th className="p-3 text-right rounded-tr-lg">発効日</th>
            </tr>
          </thead>
          <tbody>
            {MW.map((x) => (
              <tr key={x.p} className="border-b border-gray-100">
                <td className="p-3">{x.p}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.v.toLocaleString("ja-JP")}円</td>
                <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{minHolidays(x.v)}日</td>
                <td className="p-3 text-right whitespace-nowrap">{x.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※最低賃金は
        <a href="https://www.mhlw.go.jp/content/11200000/001753404.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和8年度 地域別最低賃金 全国一覧」</a>
        の答申された改定額（{MW_CHECKED}確認）。年間休日の下限は「365−20万円×12÷（8時間×最低賃金）」を切り上げた当サイト計算です。
      </p>
      <p>
        東京都と神奈川県では年間休日{minHolidays(TOKYO)}日以上、大阪府では{minHolidays(1231)}日以上が必要です。年間休日120日の会社が多い一方で、東京都で月給20万円・年間休日120日の場合は時給換算{fmtH(hourly(120))}となり、最低賃金{TOKYO.toLocaleString("ja-JP")}円を下回ります（当サイト計算）。
        全国で最も低い宮崎県（{(1085).toLocaleString("ja-JP")}円）では、年間休日{minHolidays(1085)}日以上で最低賃金を満たします。
      </p>
      <p className="mb-10">
        比べる月給からは、臨時の賃金・賞与・残業代・休日や深夜の割増賃金・精皆勤手当・通勤手当・家族手当を除きます（
        <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/chingin/newpage_43898.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「最低賃金の対象となる賃金」</a>：{MW_CHECKED}確認）。
        求人票の「月給20万円」に固定残業代や通勤手当が含まれている場合は、それらを除いた金額で比べてください。1日の所定労働時間が7.5時間の会社では、同じ年間休日でも時給換算が上がります。
      </p>

      <h2>20〜24歳の所定内給与が月20万円を下回る職種は{YOUNG.length}職種中{LOW.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）で、20〜24歳の労働者が1,000人以上いる{YOUNG.length}職種のうち、月20万円を下回るのは次の{LOW.length}職種です。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種</th>
              <th className="p-3 text-right">20〜24歳の所定内給与額</th>
              <th className="p-3 text-right rounded-tr-lg">月給20万円との差</th>
            </tr>
          </thead>
          <tbody>
            {LOW.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2024![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{(x.a2024![0] - 200).toFixed(1)}千円</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※出典：
        {SHOKUSHU_SOURCES.slice(1, 2).map((s) => (
          <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{s.label}</a>
        ))}
        （一般労働者・男女計・企業規模10人以上）。{SHOKUSHU_CHECKED}にe-Statで取得。20〜24歳の労働者数が1,000人以上の職種を当サイトで抽出しています。
      </p>
      <p className="mb-10">
        月20万円以上22万円未満の職種は{BAND.length}職種で、残りの{YOUNG.length - LOW.length - BAND.length}職種は20〜24歳の平均が月22万円以上です。統計上は、20代前半の平均でも月給20万円を下回る職種は少数です。
        ただし所定内給与額は平均値で、地域や企業規模による差があります。20代で月給を上げる転職を考える場合は<Link href="/type/second-new-grad/" className="text-teal font-bold hover:underline">第二新卒向けの転職エージェント</Link>、
        20〜24歳で月22万円を下回る職種の一覧は<Link href="/knowledge/gesshu-22man-tedori/" className="text-teal font-bold hover:underline">月給22万円の手取り</Link>のページで確認できます。
      </p>

      <h3>入社1年目と2年目の手取りの違い</h3>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれます。学校を卒業して就職した1年目は住民税がかからないため、手取りは月{yen(firstYear)}が目安です。
        2年目の6月以降は住民税が月{yen(r.residentTax / 12)}差し引かれ、月{yen(r.netMonthly)}になります（当サイト試算・前年も月給20万円の場合）。
      </p>
    </TakeHomePage>
  );
}
