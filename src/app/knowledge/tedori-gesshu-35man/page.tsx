import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, shareAbove, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES, shokushuAnnual } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-gesshu-35man/" },
  title: "手取り35万円の額面は月約44.6万円・年収約535.2万円【2026年・令和8年の税制で試算】25〜29歳で届く職種は3職種",
  description:
    "手取り35万円に必要な額面と年収を、令和8年の税制と協会けんぽ東京支部の料率で逆算しました。40歳未満・賞与なしで月約44.6万円、年収約535.2万円、40歳以上は月約45.0万円です。25〜29歳で届く職種を賃金構造基本統計調査で調べています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り35万円の額面は月約44.6万円・年収約535.2万円【2026年】",
    description: "令和8年の税制・保険料率で、手取り35万円に必要な額面月給と年収を逆算しています。",
  },
};

const MONTHLY = 446000;
const OVER40 = 450000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const o2 = calcTakeHome(OVER40 * 12, true);
const table = [
  { t: 330000, m: 419000 },
  { t: 340000, m: 434000 },
  { t: 350000, m: 446000 },
  { t: 360000, m: 462000 },
  { t: 370000, m: 474000 },
].map((x) => ({ ...x, r: calcTakeHome(x.m * 12) }));

// 賃金構造基本統計調査（職種）第5表：25〜29歳の所定内給与額（千円）と年間賞与
const BASE = SHOKUSHU.filter((x) => x.a2529);
const MONTH_OK = BASE.filter((x) => x.a2529![0] >= MONTHLY / 1000).sort((a, b) => b.a2529![0] - a.a2529![0]);
const annual2529 = (x: (typeof BASE)[number]) => shokushuAnnual(x.a2529![0], x.a2529![1]);
const YEAR_OK = BASE.filter((x) => annual2529(x) >= (MONTHLY * 12) / 10000).sort((a, b) => annual2529(b) - annual2529(a));

const faq = [
  {
    q: "手取り35万円の額面はいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}（年収${yen(MONTHLY * 12)}）のとき、手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。`,
  },
  {
    q: "手取り35万円から引かれているものは何ですか？",
    a: `額面月給${yen(MONTHLY)}の場合、月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}が差し引かれます（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "40歳以上で手取り35万円にするには額面がいくら必要ですか？",
    a: `40歳から介護保険料が加わるため、同じ額面月給${yen(MONTHLY)}でも手取りは月${yen(o.netMonthly)}になります。手取り35万円以上にするには、額面月給${yen(OVER40)}（年収${yen(OVER40 * 12)}）が目安です（当サイト試算）。`,
  },
  {
    q: "20代後半で手取り35万円はどのくらいの水準ですか？",
    a: `令和7年 賃金構造基本統計調査で25〜29歳の所定内給与額が月${man(MONTHLY)}以上の職種は、${BASE.length}職種中${MONTH_OK.length}職種（${MONTH_OK.map((x) => x.k).join("・")}）でした。賞与を含む年収換算で${man(MONTHLY * 12)}以上になる職種も${YEAR_OK.length}職種です。所定内給与額は残業代を含まないため、残業代込みで届く人はこれより多いと考えられます。`,
  },
  {
    q: "手取り35万円の年収は全体のどのくらいですか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した給与所得者のうち年収500万円超の人は${shareAbove(500)}、600万円超の人は${shareAbove(600)}です。賞与なしで手取り35万円となる年収535.2万円は、この2つの区分の間にあたります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-gesshu-35man/"
      annual={MONTHLY * 12}
      crumb="手取り35万円の額面"
      h1="手取り35万円の額面は月約44.6万円・年収約535.2万円【2026年】"
      lead={
        <>
          <p>
            手取り35万円に必要な額面は、<strong>月{man(MONTHLY)}（年収{man(MONTHLY * 12)}）</strong>が目安です（40歳未満・賞与なし）。
            額面月給{yen(MONTHLY)}の手取りは月{yen(r.netMonthly)}で、社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれます。
          </p>
          <p className="mt-2">
            額面月給を1,000円刻みで計算し、手取りが35万円以上になる最小の月給を求めました。40歳以上は介護保険料が加わるため、額面月給{yen(OVER40)}（手取り月{yen(o2.netMonthly)}）が必要です。
          </p>
        </>
      }
      compareHeading="手取り33万〜37万円に必要な額面（早見表）"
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
                  <tr key={x.t} className={`border-b border-gray-100 ${x.t === 350000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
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
            1つ目の表は年収換算の手取りの比較、2つ目の表は手取りの月額から逆算した額面月給です（当サイト試算・40歳未満）。
            手取り34万円から35万円に増やすのに必要な額面の増加は{yen(table[2].m - table[1].m)}ですが、35万円から36万円では{yen(table[3].m - table[2].m)}必要です。
            額面月給44.6万円は標準報酬月額44万円の区分（42.5万円以上45.5万円未満）に入り、45.5万円以上になると47万円の区分に上がって社会保険料が増えるためです（
            <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
            区分が上がった後の手取りは<Link href="/knowledge/tedori-gesshu-36man/" className="text-teal hover:underline">手取り36万円の額面</Link>で試算しています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-gesshu-33man/", label: "手取り33万円の額面" },
        { href: "/knowledge/tedori-gesshu-36man/", label: "手取り36万円の額面" },
        { href: "/knowledge/tedori-gesshu-37man/", label: "手取り37万円の額面" },
        { href: "/knowledge/gesshu-35man-tedori/", label: "月給35万円の手取り" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/knowledge/hakuhodo-dai2-shinsotsu/", label: "博報堂に第二新卒で入れるか（キャリア採用の月額の例）" },
      ]}
    >
      <h2>25〜29歳で所定内給与が月44.6万円以上の職種は{BASE.length}職種中{MONTH_OK.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）で、20代後半に手取り35万円の額面（44.6万円）に届く職種を調べました。
        あわせて、年間賞与を加えた年収換算（所定内給与額×12＋年間賞与その他特別給与額）が535.2万円以上になる職種も抜き出しています。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種</th>
              <th className="p-3 text-right">25〜29歳の所定内給与額</th>
              <th className="p-3 text-right">年間賞与など</th>
              <th className="p-3 text-right">年収換算</th>
              <th className="p-3 text-right rounded-tr-lg">25〜29歳の労働者数</th>
            </tr>
          </thead>
          <tbody>
            {YEAR_OK.map((x) => (
              <tr key={x.k} className={`border-b border-gray-100 ${x.a2529![0] >= MONTHLY / 1000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2529![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2529![1].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{annual2529(x).toFixed(1)}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{(x.a2529![2] * 10).toLocaleString("ja-JP")}人</td>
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
        （一般労働者・男女計・企業規模10人以上）。{SHOKUSHU_CHECKED}にe-Statで取得。色付きの行は所定内給与額が月44.6万円以上の職種です。職種（小分類）のうち「不詳」を除く{BASE.length}職種から当サイトで抽出しています。労働者数は調査の推計値で、大学准教授（25〜29歳）のように推計の対象者が少ない区分は値の振れが大きい点に注意が必要です。
      </p>
      <p className="mb-10">
        20代後半で、残業代を含まない月給だけで手取り35万円に届くのは航空機操縦士・その他の経営・金融・保険専門職業従事者・医師の3職種に限られます。
        賞与を含めた年収で見ると、管理的職業従事者やシステムコンサルタント・設計者も年収535.2万円以上の水準です。
        賞与がある会社では、月の手取りが35万円未満でも年収ベースでは同じ水準になることがあります。
        20代で年収を上げる転職を考える場合は、<Link href="/age/20s/" className="text-teal font-bold hover:underline">20代向けの転職エージェント</Link>や
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>を参考にしてください。
      </p>
    </TakeHomePage>
  );
}
