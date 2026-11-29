import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-34man-tedori/" },
  title: "月収34万円の手取りは約26.9万円【2026年・令和8年の税制で試算】20代後半と40代後半で比べた月収34万円の位置",
  description:
    "額面の月収34万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月約26.9万円（約79.4%）です。25〜29歳と45〜49歳の職種別の所定内給与（賃金構造基本統計調査）で、月34万円以上の職種がいくつあるかを比べています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月収34万円の手取りは約26.9万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月収34万円の手取りと内訳、20代後半・40代後半の職種別の月給との比較を試算しています。",
  },
};

const MONTHLY = 340000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const lo1 = calcTakeHome(329000 * 12);
const lo2 = calcTakeHome(330000 * 12);
const firstYear = (r.net + r.residentTax) / 12;
const table = [320000, 329000, 330000, 340000, 349000, 350000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 賃金構造基本統計調査（職種）第5表：労働者数1,000人（100十人）以上の職種
const B2529 = SHOKUSHU.filter((x) => x.a2529 && x.a2529[2] >= 100);
const H2529 = B2529.filter((x) => x.a2529![0] >= 340).sort((p, q) => q.a2529![0] - p.a2529![0]);
const B4549 = SHOKUSHU.filter((x) => x.a4549 && x.a4549[2] >= 100);
const H4549 = B4549.filter((x) => x.a4549![0] >= 340);

const faq = [
  {
    q: "月収34万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収34万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月収34万円の年収はいくらですか？",
    a: `賞与がない場合は408万円です。賞与が年2か月分（68万円）ある場合は年収476万円になります。手取りの年額は賞与なしで約${Math.round(r.net / 10000)}万円です（当サイト試算）。`,
  },
  {
    q: "20代で月収34万円は高いですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」で、25〜29歳の労働者が1,000人以上いる${B2529.length}職種のうち、所定内給与額（残業代・賞与を含まない月額）の平均が34万円以上の職種は${H2529.length}職種です。45〜49歳では${B4549.length}職種中${H4549.length}職種が34万円以上です。20代後半で所定内給与が月34万円であれば、統計上は高い水準です。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-34man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収34万円の手取り"
      h1="月収34万円の手取りは約26.9万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月収34万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約26.9万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            職種別の統計では、所定内給与が月34万円以上の職種は<strong>25〜29歳で{B2529.length}職種中{H2529.length}職種、45〜49歳で{B4549.length}職種中{H4549.length}職種</strong>です。
            賞与がない場合の年収は408万円です。以下の内訳・比較表は年収換算（408万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収32万〜36万円の手取り（早見表）"
      compare={[320000, 330000, 340000, 350000, 360000].map((m) => m * 12)}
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
            月収33万円から34.9万円までは標準報酬月額34万円の同じ区分です（
            <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
            月収32.9万円（手取り{yen(lo1.netMonthly)}）から33万円（手取り{yen(lo2.netMonthly)}）に上がると区分が変わり、手取りが逆転します。
            35万円の境目は<Link href="/knowledge/gesshu-35man-tedori/" className="text-teal font-bold hover:underline">月収35万円の手取り</Link>で解説しています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-33man-tedori/", label: "月収33万円の手取り" },
        { href: "/knowledge/gesshu-35man-tedori/", label: "月収35万円の手取り" },
        { href: "/knowledge/gesshu-36man-tedori/", label: "月収36万円の手取り" },
        { href: "/knowledge/gesshu-55man-tedori/", label: "月収55万円の手取り" },
        { href: "/knowledge/tedori-gesshu-27man/", label: "手取り27万円の額面" },
        { href: "/knowledge/tedori-400man/", label: "年収400万円の手取り" },
        { href: "/knowledge/salary-25sai/", label: "25歳の平均年収" },
      ]}
    >
      <h2>25〜29歳で所定内給与が月34万円以上の職種は{B2529.length}職種中{H2529.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）から、25〜29歳の労働者が1,000人以上いる{B2529.length}職種を対象に、月34万円以上の職種を高い順に並べました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種</th>
              <th className="p-3 text-right">25〜29歳の所定内給与額</th>
              <th className="p-3 text-right rounded-tr-lg">45〜49歳の所定内給与額</th>
            </tr>
          </thead>
          <tbody>
            {H2529.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2529![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a4549 ? `${x.a4549[0].toFixed(1)}千円` : "—"}</td>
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
        （一般労働者・男女計・企業規模10人以上）。{SHOKUSHU_CHECKED}にe-Statで取得。該当年齢の労働者数が1,000人以上の職種を当サイトで抽出しています。
      </p>
      <p className="mb-10">
        25〜29歳で月34万円以上の職種は、医師・管理職・システムコンサルタント・公認会計士など、資格や専門性が求められる職種が中心です。
        20代後半で所定内給与が月34万円であれば、統計上はほとんどの職種の平均を上回ります。ただし残業代を含む「月収」で34万円の場合は、所定内給与だけで比べると水準が下がる点にご注意ください。
      </p>

      <h2>45〜49歳では{B4549.length}職種中{H4549.length}職種が月34万円以上</h2>
      <p>
        同じ統計で45〜49歳の労働者が1,000人以上いる{B4549.length}職種を見ると、所定内給与額が月34万円以上の職種は{H4549.length}職種で、約{Math.round((H4549.length / B4549.length) * 100)}%にあたります（当サイト集計）。
        40代後半では月34万円はおおむね職種別の平均の中ほどの水準で、20代後半とは位置づけが大きく異なります。
      </p>
      <p className="mb-10">
        40歳以上の場合は介護保険料が加わるため、同じ月収34万円でも手取りは月{yen(o.netMonthly)}と、40歳未満より月{yen(r.netMonthly - o.netMonthly)}少なくなります（当サイト試算）。
        年齢と職種による年収の違いは<Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の年収ランキング</Link>、
        年収を上げる転職の相談先は<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向けの転職エージェント</Link>で確認できます。
      </p>

      <h3>転職1年目と2年目の手取りの違い</h3>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれます。転職で月収が34万円に上がった場合、翌年5月までは前年の所得に応じた住民税が続きます。
        前年に所得がない場合（学校を卒業した1年目など）の手取りは月{yen(firstYear)}、前年も月収34万円の場合は住民税が月{yen(r.residentTax / 12)}差し引かれ、月{yen(r.netMonthly)}になります（当サイト試算）。
      </p>
    </TakeHomePage>
  );
}
