import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, marginalRate, pct, yen, shareAbove, shareBand } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-75man-tedori/" },
  title: "月収75万円の手取りは約55.1万円【2026年・令和8年の税制で試算】基礎控除が下がる月収70.9万円・年収900万円以上の職種",
  description:
    "額面の月収75万円の手取りを令和8年分の税制と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満・賞与なしで月約55.1万円（約73.5%）です。月収70.9万円で所得税の基礎控除が下がる仕組みと、賞与込みの年収が900万円以上の職種も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月収75万円の手取りは約55.1万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月収75万円の手取りと内訳、基礎控除・標準報酬月額の境目、年収900万円以上の職種を試算・整理しています。",
  },
};

const MONTHLY = 750000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const firstYear = (r.net + r.residentTax) / 12;
const b1 = calcTakeHome(708000 * 12);
const b2 = calcTakeHome(709000 * 12);
const g1 = calcTakeHome(729000 * 12);
const g2 = calcTakeHome(730000 * 12);
const table = [700000, 708000, 709000, 720000, 729000, 730000, 740000, 750000, 769000, 770000, 800000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 令和7年 賃金構造基本統計調査（職種）第1表・第5表：年収の目安（所定内給与額×12＋年間賞与）が900万円以上の職種（当サイト計算・千円）
const A = (m: number, b: number) => m * 12 + b;
const over = SHOKUSHU.filter((x) => A(x.t[0], x.t[1]) >= 9000).sort((a, z) => A(z.t[0], z.t[1]) - A(a.t[0], a.t[1]));
const over4549 = SHOKUSHU.filter((x) => x.a4549 && A(x.a4549[0], x.a4549[1]) >= 9000).sort(
  (a, z) => A(z.a4549![0], z.a4549![1]) - A(a.a4549![0], a.a4549![1]),
);

const faq = [
  {
    q: "月収75万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収75万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月収75万円の年収はどのくらいの位置ですか？",
    a: `賞与なしの月収75万円は年収900万円です。国税庁「令和7年分 民間給与実態統計調査」第16表では、年収900万円を超える給与所得者は${shareAbove(900)}、800万円超900万円以下は${shareBand(8)}です（当サイト集計）。`,
  },
  {
    q: "月収75万円の所得税率は何%ですか？",
    a: `賞与なしの月収75万円（年収900万円）の場合、所得税の課税所得は${yen(r.taxable)}で、速算表の税率は${marginalRate(r.taxable)}%の区分（課税所得330万円以上695万円未満）です（国税庁 No.2260）。基礎控除は62万円が適用されます。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-75man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収75万円の手取り"
      h1="月収75万円の手取りは約55.1万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月収75万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約55.1万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収75万円では、厚生年金保険料は上限（標準報酬月額65万円）に達しており、健康保険料は標準報酬月額75万円の区分で計算されます。所得税の基礎控除は、月収70.9万円を超えた時点で67万円から62万円に下がっています。
            賞与がない場合の年収は900万円です。以下の内訳・比較表は年収換算（900万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収65万〜85万円の手取り（早見表）"
      compare={[650000, 700000, 750000, 800000, 850000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className="p-3 text-right">標準報酬月額（健康保険）</th>
                  <th className="p-3 text-right">基礎控除（所得税）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.basic / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの健康保険の標準報酬月額・所得税の基礎控除・手取り月額です（当サイト試算・40歳未満・賞与なし）。
            月収70.8万円と70.9万円（基礎控除）、72.9万円と73万円・76.9万円と77万円（健康保険の区分）の間で、手取りがそれぞれ逆転しています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-65man-tedori/", label: "月収65万円の手取り" },
        { href: "/knowledge/gesshu-80man-tedori/", label: "月収80万円の手取り" },
        { href: "/knowledge/tedori-900man/", label: "年収900万円の手取り" },
        { href: "/knowledge/nenshu-800man-shokugyo/", label: "年収800万円の職業" },
        { href: "/knowledge/tedori-550man/", label: "年収550万円の手取り" },
        { href: "/knowledge/shokugyo-nenshu-ranking/", label: "職業別の年収ランキング" },
      ]}
    >
      <h2>月収70.9万円で所得税の基礎控除が下がる</h2>
      <p>
        令和8年分・令和9年分の所得税の基礎控除は、合計所得金額489万円超655万円以下で67万円、655万円超2,350万円以下で62万円です（
        <a href="https://www.nta.go.jp/publication/pamph/gensen/nencho2026/pdf/102.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">国税庁「令和8年分 年末調整のしかた」</a>）。
        給与だけの場合、合計所得金額655万円は年収850万円（賞与なしで月収約70.8万円）にあたります。
      </p>
      <p>
        当サイトの試算では、月収70.8万円から70.9万円に上がると基礎控除が5万円下がり、手取りは月{yen(b1.netMonthly - b2.netMonthly)}少なくなります。
        差は小さいものの、昇給や残業代で月収が70万円台に乗る場合は、年収850万円前後で所得税の計算が変わる点を知っておくと、手取りの変化を読みやすくなります。
        なお、同資料では令和10年分以後は合計所得金額132万円超2,350万円以下の基礎控除が一律62万円とされており、この境目はなくなります。
      </p>
      <h3>月収72.9万円→73万円でも手取りが逆転する</h3>
      <p className="mb-10">
        健康保険では、報酬月額69.5万円以上73万円未満が標準報酬月額71万円、73万円以上77万円未満が75万円の区分です（健康保険法 第40条）。
        月収73万円は72.9万円より健康保険料が月{yen((g2.health - g1.health) / 12)}多く、手取りは月{yen(g1.netMonthly - g2.netMonthly)}少なくなります（当サイト試算）。月収75万円は75万円の区分のほぼ中央にあり、月収77万円以上になると79万円の区分に上がります。
        厚生年金保険料は月収63.5万円以上で上限（標準報酬月額65万円）に達しているため、月収75万円では健康保険料だけが区分に応じて増えます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/20200825.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構 厚生年金保険料額表</a>）。
        年収で見た境目は<Link href="/knowledge/tedori-900man/" className="text-teal font-bold hover:underline">年収900万円の手取り</Link>のページでも解説しています。
      </p>

      <h2>賞与込みの年収の目安が900万円以上の職種（賃金構造基本統計調査）</h2>
      <p>
        月収75万円・賞与なしの年収900万円を、賞与を含めて上回る職種を確認しました。厚生労働省「令和7年 賃金構造基本統計調査」の職種別集計（144職種）で、年収の目安（所定内給与額×12＋年間賞与・当サイト計算）が900万円以上の職種は、全年齢で{over.length}職種、45〜49歳で{over4549.length}職種です。
      </p>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（全年齢）</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {over.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{(A(x.t[0], x.t[1]) / 10).toFixed(1)}万円</td>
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
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {over4549.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{(A(x.a4549![0], x.a4549![1]) / 10).toFixed(1)}万円</td>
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
        （一般労働者・産業計・企業規模10人以上・男女計）。{SHOKUSHU_CHECKED}にe-Statで取得し、当サイトで計算しています。所定内給与額は残業代を含みません。
      </p>
      <p className="mb-10">
        全年齢では医師・航空機操縦士などの専門職に加え、管理的職業従事者（会社の課長相当以上の管理職や役員など）が年収の目安956.3万円で900万円を上回ります。
        45〜49歳に限ると、システムコンサルタント・設計者、公認会計士，税理士、研究者も900万円以上になります。月給だけで75万円に届かなくても、賞与を含めると同じ年収水準になる職種がある点に注意が必要です。
        月収75万円クラスの求人を扱う転職サービスは<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス転職エージェントの比較</Link>をご覧ください。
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
              <td className="p-3">前年も月収75万円の場合（6月以降）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれます（総務省 個人住民税）。前年の所得が低い状態から月収75万円の仕事に転職した場合、翌年6月から住民税が月{yen(r.residentTax / 12)}程度に増え、手取りが減ります。
      </p>
    </TakeHomePage>
  );
}
