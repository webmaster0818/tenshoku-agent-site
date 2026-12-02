import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, marginalRate, pct, shareAbove, shareBand, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES, shokushuAnnual } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-90man-tedori/" },
  title: "月収90万円の手取りは約65.1万円【2026年・令和8年の税制で試算】所得税23%の区分に入る月収・年収1080万円の職種",
  description:
    "額面の月収90万円の手取りを令和8年分の税制と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満・賞与なしで月約65.1万円（約72.3%）です。所得税率が23%に上がる境目、手取りが逆転する月収、年収換算1,080万円を平均で超える職種も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月収90万円の手取りは約65.1万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月収90万円の手取りと内訳、所得税23%の区分との関係、年収1,080万円を超える職種を試算・整理しています。",
  },
};

const MONTHLY = 900000;
const ANNUAL = MONTHLY * 12;
const r = calcTakeHome(ANNUAL);
const o = calcTakeHome(ANNUAL, true);
const firstYear = (r.net + r.residentTax) / 12;
const t1 = calcTakeHome(901000 * 12);
const t2 = calcTakeHome(902000 * 12);
const a1 = calcTakeHome(904000 * 12);
const a2 = calcTakeHome(905000 * 12);
const table = [850000, 880000, 900000, 901000, 902000, 904000, 905000, 950000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 職種別の年収換算（所定内給与額×12＋年間賞与その他特別給与額・令和7年 賃金構造基本統計調査・万円）
const annualAll = SHOKUSHU.map((x) => ({ k: x.k, v: shokushuAnnual(x.t[0], x.t[1]) }))
  .filter((x) => x.v >= 1080)
  .sort((a, b) => b.v - a.v);
const annual4549 = SHOKUSHU.filter((x) => x.a4549)
  .map((x) => ({ k: x.k, v: shokushuAnnual(x.a4549![0], x.a4549![1]) }))
  .filter((x) => x.v >= 1080)
  .sort((a, b) => b.v - a.v);

const faq = [
  {
    q: "月収90万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収90万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月収90万円の所得税率は何%ですか？",
    a: `賞与なしの月収90万円（年収1,080万円）の課税所得は${yen(r.taxable)}で、速算表の税率は${marginalRate(r.taxable)}%の区分（課税所得330万円以上695万円未満）です（国税庁 No.2260）。当サイトの試算では、月収90.2万円から課税所得が695万円以上になり、23%の区分に入ります。`,
  },
  {
    q: "月収90万円（年収1,080万円）の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」では、年収1,000万円を超える人は1年を通じて勤務した給与所得者の${shareAbove(1000)}、1,000万円超1,500万円以下の人は${shareBand(10)}です（当サイトで計算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-90man-tedori/"
      annual={ANNUAL}
      crumb="月収90万円の手取り"
      h1="月収90万円の手取りは約65.1万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月収90万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約65.1万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収90万円は、<strong>所得税率が20%から23%に上がる直前の水準</strong>です（当サイト試算では月収90.2万円から23%）。厚生年金保険料はすでに上限で、税率の上昇と健康保険の区分の上昇が手取りの伸びを抑えます。
            賞与がない場合の年収は1,080万円です。以下の内訳・比較表は年収換算（1,080万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収80万〜100万円の手取り（早見表）"
      compare={[800000, 850000, 900000, 950000, 1000000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className="p-3 text-right">標準報酬月額（健康保険）</th>
                  <th className="p-3 text-right">所得税の税率</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{marginalRate(x.r.taxable)}%</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの健康保険の標準報酬月額・所得税の税率（速算表の区分）・手取り月額です（当サイト試算・40歳未満・賞与なし）。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-80man-tedori/", label: "月収80万円の手取り" },
        { href: "/knowledge/gesshu-100man-tedori/", label: "月収100万円の手取り" },
        { href: "/knowledge/gesshu-65man-tedori/", label: "月収65万円の手取り" },
        { href: "/knowledge/tedori-1000man/", label: "年収1000万円の手取り" },
        { href: "/knowledge/tedori-1100man/", label: "年収1100万円の手取り" },
        { href: "/knowledge/nenshu-1000man-shokugyo/", label: "年収1000万円の職業" },
      ]}
    >
      <h2>月収90.2万円から所得税率が23%になる</h2>
      <p>
        所得税の税率は、課税所得330万円以上695万円未満が20%、695万円以上900万円未満が23%です（
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">国税庁 No.2260 所得税の税率</a>）。
        賞与なしの月収90万円の課税所得は{yen(r.taxable)}で、695万円まで残り{yen(6950000 - r.taxable)}です。当サイトの試算では、月収90.1万円の課税所得は{yen(t1.taxable)}、月収90.2万円は{yen(t2.taxable)}で、90.2万円から23%の区分に入ります。
      </p>
      <p>
        税率が上がるのは695万円を超えた部分だけで、課税所得全体に23%がかかるわけではありません。月収90.1万円と90.2万円の手取りの差は月{yen(t2.netMonthly - t1.netMonthly)}で、手取りは減りません（当サイト試算）。
      </p>
      <h3>月収90.4万円→90.5万円で手取りが逆転する</h3>
      <p className="mb-10">
        手取りが減るのは税率ではなく健康保険の区分が変わるときです。報酬月額90.5万円以上95.5万円未満は標準報酬月額93万円の区分で、90.5万円未満の88万円の区分より健康保険料が月{yen((a2.health - a1.health) / 12)}上がります（
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
        このため月収90.5万円は90.4万円より手取りが月{yen(a1.netMonthly - a2.netMonthly)}少なくなります（当サイト試算・40歳未満）。標準報酬月額は4月〜6月の報酬（残業代・通勤手当を含む）の平均で決まるため、月収90万円前後の方は、この時期の残業代で区分が変わることがあります（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>：2026年11月25日確認）。
      </p>

      <h2>年収換算で1,080万円を平均で超える職種（賃金構造基本統計調査）</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別集計（{SHOKUSHU.length}職種）から、所定内給与額×12か月＋年間賞与その他特別給与額で年収を換算し、月収90万円×12か月の1,080万円以上になる職種を全年齢と45〜49歳に分けて並べました（当サイト計算）。
      </p>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（全年齢）</th>
                <th className="p-3 text-right rounded-tr-lg">年収換算</th>
              </tr>
            </thead>
            <tbody>
              {annualAll.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v.toFixed(1)}万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（45〜49歳）</th>
                <th className="p-3 text-right rounded-tr-lg">年収換算</th>
              </tr>
            </thead>
            <tbody>
              {annual4549.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v.toFixed(1)}万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※出典：
        {SHOKUSHU_SOURCES.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "、"}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{s.label}</a>
          </span>
        ))}
        （一般労働者・産業計・企業規模10人以上・男女計）。{SHOKUSHU_CHECKED}にe-Statで取得し、当サイトで年収に換算して並べ替えています。
      </p>
      <p className="mb-10">
        全年齢の平均で1,080万円を超えるのは{annualAll.length}職種、45〜49歳では{annual4549.length}職種です。管理的職業従事者（課長相当以上の管理職や役員など）の年収換算は全年齢で約956.3万円で、1,080万円には届きません。
        賞与の多い職種では、月給が90万円に届かなくても年収では同じ水準になります。年収で比べた順位は<Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の年収ランキング</Link>、年収1,000万円クラスの求人を扱う転職サービスは<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス転職エージェントの比較</Link>をご覧ください。
        大手企業の中途採用で示される年収の幅の例は<Link href="/knowledge/ntt-docomo-business-nenshu/" className="text-teal font-bold hover:underline">NTTドコモビジネスの年収（募集5件の提示年収）</Link>にまとめています。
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
              <td className="p-3">前年の所得がない場合</td>
              <td className="p-3 text-right whitespace-nowrap">0円</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(firstYear)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">前年も月収90万円の場合（6月以降）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれます（総務省 個人住民税）。前年の所得が低い状態から月収90万円の仕事に転職した場合、翌年6月から住民税が月{yen(r.residentTax / 12)}程度に増え、手取りが減ります。
      </p>
    </TakeHomePage>
  );
}
