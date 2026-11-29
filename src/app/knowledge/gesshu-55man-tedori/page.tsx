import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-55man-tedori/" },
  title: "月収55万円の手取りは約42.3万円【2026年・令和8年の税制で試算】月収54.4万円と54.5万円の境目と45〜49歳で月55万円を超える9職種",
  description:
    "額面の月収55万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月約42.3万円（約77.0%）です。月収54.4万円と54.5万円で手取りが逆転する標準報酬月額の境目と、45〜49歳の所定内給与が月55万円以上の職種（賃金構造基本統計調査）を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月収55万円の手取りは約42.3万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月収55万円の手取りと内訳、54.5万円の境目、45〜49歳の職種別の月給との比較を試算しています。",
  },
};

const MONTHLY = 550000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const b1 = calcTakeHome(544000 * 12);
const b2 = calcTakeHome(545000 * 12);
const firstYear = (r.net + r.residentTax) / 12;
const table = [520000, 544000, 545000, 550000, 574000, 575000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 賃金構造基本統計調査（職種）第5表：45〜49歳・労働者数1,000人（100十人）以上の職種
const BASE = SHOKUSHU.filter((x) => x.a4549 && x.a4549[2] >= 100);
const HIGH = BASE.filter((x) => x.a4549![0] >= 550).sort((p, q) => q.a4549![0] - p.a4549![0]);

const faq = [
  {
    q: "月収55万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収55万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月収54.4万円と54.5万円ではどちらの手取りが多いですか？",
    a: `月収54.4万円のほうが多くなります。報酬月額51.5万円以上54.5万円未満は標準報酬月額53万円、54.5万円以上57.5万円未満は56万円の区分で（健康保険法 第40条）、月収54.5万円では社会保険料が月${yen((b2.social - b1.social) / 12)}増え、手取りは月${yen(b1.netMonthly)}から月${yen(b2.netMonthly)}に下がります（当サイト試算）。`,
  },
  {
    q: "月収55万円の年収はいくらですか？",
    a: `賞与がない場合は660万円です。賞与が年2か月分（110万円）ある場合は年収770万円になります。手取りの年額は賞与なしで約${Math.round(r.net / 10000)}万円です（当サイト試算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-55man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収55万円の手取り"
      h1="月収55万円の手取りは約42.3万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月収55万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約42.3万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収55万円は標準報酬月額56万円の区分（報酬月額54.5万円以上57.5万円未満）にあり、<strong>月収54.4万円から54.5万円に上がると手取りが月{yen(b1.netMonthly - b2.netMonthly)}減ります</strong>（当サイト試算）。
            賞与がない場合の年収は660万円です。以下の内訳・比較表は年収換算（660万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収50万〜60万円の手取り（早見表）"
      compare={[500000, 520000, 550000, 580000, 600000].map((m) => m * 12)}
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
            月収54.5万円から57.4万円までは同じ標準報酬月額56万円の区分で、57.5万円になると59万円の区分に上がり、手取りが再び逆転します。
            月収55万円台後半から60万円にかけての所得税率・基礎控除の境目は<Link href="/knowledge/gesshu-60man-tedori/" className="text-teal font-bold hover:underline">月収60万円の手取り</Link>で解説しています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-50man-tedori/", label: "月収50万円の手取り" },
        { href: "/knowledge/gesshu-34man-tedori/", label: "月収34万円の手取り" },
        { href: "/knowledge/gesshu-60man-tedori/", label: "月収60万円の手取り" },
        { href: "/knowledge/tedori-gesshu-55man/", label: "手取り55万円の額面" },
        { href: "/knowledge/tedori-700man/", label: "年収700万円の手取り" },
        { href: "/knowledge/tedori-600man/", label: "年収600万円の手取り" },
      ]}
    >
      <h2>月収54.4万円と54.5万円で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与そのものではなく「標準報酬月額」に料率を掛けて計算します（
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
        報酬月額51.5万円以上54.5万円未満は標準報酬月額53万円、54.5万円以上57.5万円未満は56万円です。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">項目（月額）</th>
              <th className="p-3 text-right">月収54.4万円</th>
              <th className="p-3 text-right rounded-tr-lg">月収54.5万円</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">標準報酬月額</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b1.grade)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b2.grade)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">社会保険料</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b1.social / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b2.social / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">所得税＋住民税</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((b1.incomeTax + b1.residentTax) / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((b2.incomeTax + b2.residentTax) / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">手取り</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b1.netMonthly)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(b2.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        標準報酬月額は原則として4月〜6月の報酬の平均で決まり、その年の9月から1年間適用されます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>）。
        この水準では残業代や役職手当の増減で区分が変わりやすく、4〜6月の残業が多いと、その後1年間の社会保険料が上がります。
        厚生年金保険料は将来の年金額の計算にも使われるため、手取りの差だけで損得を判断できない点にご注意ください。
      </p>

      <h2>45〜49歳で所定内給与が月55万円以上の職種は{BASE.length}職種中{HIGH.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）から、45〜49歳の労働者が1,000人以上いる{BASE.length}職種を対象に、月55万円以上の職種を高い順に並べました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">職種</th>
              <th className="p-3 text-right">45〜49歳の所定内給与額</th>
              <th className="p-3 text-right rounded-tr-lg">同年間賞与</th>
            </tr>
          </thead>
          <tbody>
            {HIGH.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a4549![0].toFixed(1)}千円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.a4549![1].toFixed(1)}千円</td>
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
        （一般労働者・男女計・企業規模10人以上）。{SHOKUSHU_CHECKED}にe-Statで取得。45〜49歳の労働者数が1,000人以上の職種を当サイトで抽出しています。年間賞与は令和6年1年間の額です。
      </p>
      <p className="mb-10">
        45〜49歳でも、所定内給与の平均が月55万円以上の職種は医師・管理職・システムコンサルタント・公認会計士・大学教員などに限られます。
        残りの{BASE.length - HIGH.length}職種は平均が月55万円未満で、所定内給与が月55万円であれば40代後半でも統計上は上位の水準です。
        年収700万円前後をめざす転職の相談先は<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向けの転職エージェント</Link>、
        職種ごとの年収は<Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の年収ランキング</Link>で確認できます。
      </p>

      <h3>40歳以上の手取りと転職1年目の住民税</h3>
      <p className="mb-10">
        40〜64歳は介護保険料が加わり、月収55万円の手取りは月{yen(o.netMonthly)}と、40歳未満より月{yen(r.netMonthly - o.netMonthly)}少なくなります（当サイト試算）。
        また、住民税は前年の所得をもとに翌年6月から差し引かれます。前年に所得がない場合の手取りは月{yen(firstYear)}、前年も月収55万円の場合は住民税が月{yen(r.residentTax / 12)}差し引かれ、月{yen(r.netMonthly)}になります。
      </p>
    </TakeHomePage>
  );
}
