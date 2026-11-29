import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-24man-tedori/" },
  title: "月給24万円の手取りは約19.3万円【2026年・令和8年の税制で試算】月給24.9万円と25万円の境目と25〜29歳の職種別比較",
  description:
    "額面の月給24万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月約19.3万円（約80.6%）です。月給24.9万円と25万円で手取りが逆転する標準報酬月額の境目と、25〜29歳の所定内給与が24万円未満の職種（賃金構造基本統計調査）を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月給24万円の手取りは約19.3万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月給24万円の手取りと内訳、25万円の境目、25〜29歳の職種別の月給との比較を試算しています。",
  },
};

const MONTHLY = 240000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const hi = calcTakeHome(249000 * 12);
const next = calcTakeHome(250000 * 12);
const firstYear = (r.net + r.residentTax) / 12;
const table = [220000, 230000, 240000, 249000, 250000, 260000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 賃金構造基本統計調査（職種）第5表：25〜29歳・労働者数1,000人（100十人）以上の職種
const BASE = SHOKUSHU.filter((x) => x.a2529 && x.a2529[2] >= 100);
const LOW = BASE.filter((x) => x.a2529![0] < 240).sort((a, b) => a.a2529![0] - b.a2529![0]);

const faq = [
  {
    q: "月給24万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月給24万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月給24.9万円と25万円ではどちらの手取りが多いですか？",
    a: `月給24.9万円のほうが多くなります。報酬月額23万円以上25万円未満は標準報酬月額24万円、25万円以上27万円未満は26万円の区分で（健康保険法 第40条）、月給25万円では社会保険料が月${yen((next.social - hi.social) / 12)}増えるため、手取りは月${yen(hi.netMonthly)}から月${yen(next.netMonthly)}に下がります（当サイト試算）。`,
  },
  {
    q: "月給24万円の年収はいくらですか？",
    a: `賞与がない場合は288万円です。賞与が年2か月分（48万円）ある場合は年収336万円になります。手取りの年額は賞与なしで約${Math.round(r.net / 10000)}万円です（当サイト試算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-24man-tedori/"
      annual={MONTHLY * 12}
      crumb="月給24万円の手取り"
      h1="月給24万円の手取りは約19.3万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月給24万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約19.3万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月給24万円は標準報酬月額24万円の区分（報酬月額23万円以上25万円未満）にあり、<strong>月給25万円に上がると社会保険料の区分が変わって手取りが月{yen(hi.netMonthly - next.netMonthly)}減ります</strong>（月給24.9万円との比較）。
            賞与がない場合の年収は288万円です。以下の内訳・比較表は年収換算（288万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月給22万〜26万円の手取り（早見表）"
      compare={[220000, 230000, 240000, 250000, 260000].map((m) => m * 12)}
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
            月給23万円から24.9万円までは同じ標準報酬月額24万円の区分のため、額面が増えた分の約8割が手取りの増加になります。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-23man-tedori/", label: "月給23万円の手取り" },
        { href: "/knowledge/gesshu-26man-tedori/", label: "月給26万円の手取り" },
        { href: "/knowledge/gesshu-22man-tedori/", label: "月給22万円の手取り" },
        { href: "/knowledge/gesshu-20man-tedori/", label: "月給20万円の手取り" },
        { href: "/knowledge/tedori-gesshu-20man/", label: "手取り20万円の額面" },
        { href: "/knowledge/salary-25sai/", label: "25歳の平均年収" },
      ]}
    >
      <h2>月給24.9万円と25万円で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与そのものではなく「標準報酬月額」に料率を掛けて計算します（
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
        報酬月額23万円以上25万円未満は標準報酬月額24万円、25万円以上27万円未満は26万円です。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">項目（月額）</th>
              <th className="p-3 text-right">月給24.9万円</th>
              <th className="p-3 text-right rounded-tr-lg">月給25万円</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">標準報酬月額</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(hi.grade)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(next.grade)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">社会保険料</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(hi.social / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(next.social / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">所得税＋住民税</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((hi.incomeTax + hi.residentTax) / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((next.incomeTax + next.residentTax) / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">手取り</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(hi.netMonthly)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(next.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        標準報酬月額は原則として4月〜6月の報酬の平均で決まり、その年の9月から1年間適用されます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>）。
        残業代や通勤手当も報酬月額に含まれるため、基本給24万円でも4〜6月の残業代と通勤手当で平均が25万円以上になると26万円の区分になります。
        一方で厚生年金保険料は将来の年金額の計算にも使われるため、手取りの差だけで損得を判断できない点にご注意ください。
      </p>

      <h2>25〜29歳の所定内給与が月24万円を下回る職種は{BASE.length}職種中{LOW.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）から、25〜29歳の労働者が1,000人以上いる{BASE.length}職種を対象に、月24万円を下回る職種を低い順に並べました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種</th>
              <th className="p-3 text-right">25〜29歳の所定内給与額</th>
              <th className="p-3 text-right rounded-tr-lg">月給24万円との差</th>
            </tr>
          </thead>
          <tbody>
            {LOW.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a2529![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{(x.a2529![0] - 240).toFixed(1)}千円</td>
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
        （一般労働者・男女計・企業規模10人以上）。{SHOKUSHU_CHECKED}にe-Statで取得。25〜29歳の労働者数が1,000人以上の職種を当サイトで抽出しています。
      </p>
      <p className="mb-10">
        残りの{BASE.length - LOW.length}職種は、25〜29歳の所定内給与額の平均が月24万円以上です。20代後半で月給24万円の場合、統計上は多くの職種の平均を下回る水準といえます。
        ただし所定内給与額は平均値で、地域・企業規模による差があり、残業代は含まれません。求人票の月給と比べる場合は固定残業代が含まれていないかを確認してください。
        20代後半で月給を上げる転職を考える場合は<Link href="/type/second-new-grad/" className="text-teal font-bold hover:underline">第二新卒・20代向けの転職エージェント</Link>、
        職種ごとの年収は<Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の年収ランキング</Link>で確認できます。
      </p>
      <p className="mb-10">
        大手メーカーの新卒の基本給と比べる例として、半導体用シリコンウェーハメーカーのSUMCOでは、総合職の学部卒の基本給が276,500円、一般職の学部卒が204,480円です（いずれも2026年4月実績・
        <a href="https://www.sumcosi.com/recruit/information/guideline/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">SUMCO採用サイト「募集要項」</a>：2026年11月30日確認）。
        同じ会社でも採用区分によって基本給が月7万円以上異なるため、月給24万円が高いか低いかは職種・採用区分ごとに比べる必要があります。SUMCOの平均年間給与と推移は<Link href="/company/sumco/" className="text-teal font-bold hover:underline">SUMCOの年収</Link>のページで解説しています。
      </p>

      <h3>入社1年目と2年目の手取りの違い</h3>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれます。学校を卒業して就職した1年目は住民税がかからないため、手取りは月{yen(firstYear)}が目安です。
        2年目の6月以降は住民税が月{yen(r.residentTax / 12)}差し引かれ、月{yen(r.netMonthly)}になります（当サイト試算・前年も月給24万円の場合）。
      </p>
    </TakeHomePage>
  );
}
