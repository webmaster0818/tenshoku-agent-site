import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED } from "@/data/shokushu-r7";

const MONTHLY = 390000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
// 標準報酬月額の区分：報酬月額37万円以上39.5万円未満＝38万円（健康保険法 第40条）。月収39万円は区分の上端の手前
const lo = calcTakeHome(370000 * 12);
const edge = calcTakeHome(394000 * 12);
const up = calcTakeHome(395000 * 12);
const firstYear = (r.net + r.residentTax) / 12;
const table = [370000, 380000, 390000, 394000, 395000, 400000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);

// 厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表
// 45〜49歳の所定内給与額（男女計）が37万円以上39.5万円未満の職種（標準報酬月額38万円の区分と同じ範囲）
const withAge = SHOKUSHU.filter((x) => x.a4549);
const near = withAge.filter((x) => x.a4549![0] >= 370 && x.a4549![0] < 395).sort((p, q) => q.a4549![0] - p.a4549![0]);
// 25〜29歳で所定内給与額が37万円以上の職種
const young = SHOKUSHU.filter((x) => x.a2529);
const youngOver = young.filter((x) => x.a2529![0] >= 370).sort((p, q) => q.a2529![0] - p.a2529![0]);
const SHOKUSHU_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-39man-tedori/" },
  title: `月収39万円の手取りは${NET}【2026年・令和8年の税制で試算】45〜49歳の平均月給が近い${near.length}職種と25〜29歳で届く${youngOver.length}職種`,
  description: `額面の月収39万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}です。45〜49歳の平均月給が37万〜39.4万円の${near.length}職種と、25〜29歳で平均月給が37万円以上の${youngOver.length}職種を掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月収39万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月収39万円の手取りと内訳、45〜49歳・25〜29歳の平均月給が近い職種を試算しています。",
  },
};

const faq = [
  {
    q: "月収39万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収39万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月収39万円の年収はいくらですか？",
    a: `賞与がない場合は468万円です。手取りの年額は約${Math.round(r.net / 10000)}万円です（当サイト試算）。賞与がある場合は、賞与にも社会保険料と所得税がかかるため、手取りの年額は賞与額に応じて変わります。`,
  },
  {
    q: "45〜49歳で平均月給が39万円前後の職種は何ですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種別の所定内給与額（45〜49歳・男女計）が37万円以上39.5万円未満の職種は、${withAge.length}職種中${near.length}職種です。${near.map((x) => `${x.k}（${x.a4549![0].toFixed(1)}千円）`).join("、")}です。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-39man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収39万円の手取り"
      h1={`月収39万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月収39万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>が目安です（賞与なし・独身・東京都・協会けんぽ）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            厚生労働省の賃金構造基本統計調査では、<strong>45〜49歳の平均月給（所定内給与額）が37万〜39.4万円の職種は{withAge.length}職種中{near.length}職種</strong>、25〜29歳で37万円以上の職種は{young.length}職種中{youngOver.length}職種です。
            賞与がない場合の年収は468万円です。以下の内訳・比較表は年収換算（468万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収37万〜41万円の手取り（早見表）"
      compare={[370000, 380000, 390000, 400000, 410000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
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
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの標準報酬月額・社会保険料・手取り月額です（当サイト試算・40歳未満・賞与なし）。
            月収39万円は標準報酬月額38万円の区分（37万円以上39.5万円未満）に入ります。月収37万円から39万円まで2万円上がっても社会保険料の増加は月{yen((r.social - lo.social) / 12)}で、手取りは月{yen(r.netMonthly - lo.netMonthly)}増えます。
            一方、月収39.5万円になると41万円の区分に上がり、月収39.4万円の手取り（月{yen(edge.netMonthly)}）より月{yen(edge.netMonthly - up.netMonthly)}少なくなります。境目の詳しい説明は
            <Link href="/knowledge/gesshu-38man-tedori/" className="text-teal font-bold hover:underline">月収38万円の手取り</Link>にまとめています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-38man-tedori/", label: "月収38万円の手取り" },
        { href: "/knowledge/gesshu-40man-tedori/", label: "月収40万円の手取り" },
        { href: "/knowledge/gesshu-41man-tedori/", label: "月収41万円の手取り" },
        { href: "/knowledge/gesshu-15man-tedori/", label: "月収15万円の手取り" },
        { href: "/knowledge/tedori-450man/", label: "年収450万円の手取り" },
        { href: "/knowledge/salary-45sai/", label: "45歳の平均年収" },
      ]}
    >
      <h2>45〜49歳の平均月給が39万円前後（37万〜39.4万円）の{near.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）で、45〜49歳（男女計）の値が標準報酬月額38万円の区分と同じ範囲（37万円以上39.5万円未満）に入る職種を並べました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種（45〜49歳）</th>
              <th className="p-3 text-right">所定内給与額</th>
              <th className="p-3 text-right">年間賞与など</th>
              <th className="p-3 text-right rounded-tr-lg">全年齢の所定内給与額</th>
            </tr>
          </thead>
          <tbody>
            {near.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a4549![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a4549![1].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.t[0].toFixed(1)}千円</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        表の{near.length}職種は、技術者・建設・機械整備・鉄道・ビル管理などの職種です。全年齢の平均では25万〜35万円台で、45〜49歳になると月収39万円前後に届きます。
        なお、所定内給与額は労働者数で平均した値で、企業規模や地域によって差があります。月収39万円が高いか低いかは、年齢と職種をそろえて比べることをおすすめします。
        企業ごとの平均年間給与は有価証券報告書で確認でき、業界内の比較の例として<Link href="/company/keshohin-uriage/" className="text-teal font-bold hover:underline">化粧品メーカーの売上高ランキング（平均年収つき）</Link>があります。
      </p>

      <h2>25〜29歳で平均月給が37万円以上の{youngOver.length}職種</h2>
      <p>
        同じ調査で、25〜29歳（男女計）の所定内給与額が37万円以上の職種は{young.length}職種中{youngOver.length}職種でした。20代後半で月収39万円前後に届く職種は、医師・航空機操縦士・大学教員などの資格や専門性が要る職種と、管理職・システムコンサルタントに限られます。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種（25〜29歳）</th>
              <th className="p-3 text-right">所定内給与額</th>
              <th className="p-3 text-right rounded-tr-lg">年間賞与など</th>
            </tr>
          </thead>
          <tbody>
            {youngOver.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2529![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2529![1].toFixed(1)}千円</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※出典：<a href={SHOKUSHU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和7年 賃金構造基本統計調査（職種）第5表（年齢階級別）</a>・
        <a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">（職種）第1表</a>（{SHOKUSHU_CHECKED}取得）。一般労働者・産業計・企業規模10人以上・男女計。年間賞与などは令和6年1年間の額です。
      </p>
      <p className="mb-10">
        システムコンサルタント・設計者は、資格が必須ではない職種のなかで25〜29歳の平均月給が37万円を超えています。
        IT職で月収を上げたい場合は<Link href="/type/it-engineer/" className="text-teal font-bold hover:underline">ITエンジニア向けの転職エージェント</Link>、年収アップの実績を公表している転職エージェントは
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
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
              <td className="p-3">2年目の6月以降（前年も月収39万円）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれるため（総務省 個人住民税）、前年に所得がない状態で月収39万円の仕事に就いた場合、2年目の6月から手取りが月{yen(firstYear - r.netMonthly)}少なくなります。
        転職の場合は前年の勤め先の所得で住民税がかかるため、この差は生じません。
      </p>
    </TakeHomePage>
  );
}
