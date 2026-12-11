import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED } from "@/data/shokushu-r7";

const MONTHLY = 470000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
// 標準報酬月額の区分：報酬月額45.5万円以上48.5万円未満＝47万円（健康保険法 第40条）。月収47万円は区分のほぼ中央
const prevTop = calcTakeHome(454000 * 12); // 44万円の区分の上端
const low = calcTakeHome(455000 * 12); // 47万円の区分の下端
const high = calcTakeHome(484000 * 12); // 47万円の区分の上端
const nextLow = calcTakeHome(485000 * 12); // 50万円の区分の下端
const firstYear = (r.net + r.residentTax) / 12;
const table = [454000, 455000, 460000, 470000, 480000, 484000, 485000].map((m) => ({ m, r: calcTakeHome(m * 12), o: calcTakeHome(m * 12, true) }));
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);
// 区分の中で月収が1万円上がったときの手取りの増加（46万円→47万円）
const per1man = r.netMonthly - calcTakeHome(460000 * 12).netMonthly;
// 月収45.4万円（44万円の区分の上端）の手取りに追いつく月収（1,000円刻みで探索）
let catchUp = 455000;
while (calcTakeHome(catchUp * 12).netMonthly < prevTop.netMonthly) catchUp += 1000;

// 厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表：45〜49歳の所定内給与額（男女計）が45.5万円以上48.5万円未満の職種
const withAge = SHOKUSHU.filter((x) => x.a4549);
const near = withAge.filter((x) => x.a4549![0] >= 455 && x.a4549![0] < 485).sort((p, q) => q.a4549![0] - p.a4549![0]);
const over = withAge.filter((x) => x.a4549![0] >= 485).length;
const young = SHOKUSHU.filter((x) => x.a2529 && x.a2529[0] >= 455).sort((p, q) => q.a2529![0] - p.a2529![0]);
const SHOKUSHU_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-47man-tedori/" },
  title: `月収47万円の手取りは${NET}【2026年・令和8年の税制で試算】40歳以上の介護保険料と45〜49歳の平均月給が近い${near.length}職種`,
  description: `額面の月収47万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}です。40歳以上の手取り、45.5万〜48.4万円の区分内の差、45〜49歳の平均月給が近い${near.length}職種を掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月収47万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月収47万円の手取りと内訳、40歳以上の介護保険料の影響、45〜49歳の平均月給が近い職種を試算しています。",
  },
};

const faq = [
  {
    q: "月収47万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収47万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "40歳になると月収47万円の手取りはいくら減りますか？",
    a: `40歳から64歳までは健康保険料に介護保険料が加わります。当サイトの試算では、月収47万円の手取りは40歳未満の月${yen(r.netMonthly)}から月${yen(o.netMonthly)}になり、月${yen(r.netMonthly - o.netMonthly)}（年${yen((r.net - o.net))}）少なくなります。介護保険料は社会保険料控除の対象のため、所得税と住民税は少し下がります。`,
  },
  {
    q: "45〜49歳で平均月給が47万円前後の職種は何ですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種別の所定内給与額（45〜49歳・男女計）が45.5万円以上48.5万円未満の職種は、${withAge.length}職種中${near.length}職種です。${near.map((x) => `${x.k}（${x.a4549![0].toFixed(1)}千円）`).join("、")}です。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-47man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収47万円の手取り"
      h1={`月収47万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月収47万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>、<strong>40〜64歳で月{yen(o.netMonthly)}</strong>が目安です（賞与なし・独身・東京都・協会けんぽ）。
            40歳未満の場合、社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収47万円は標準報酬月額47万円の区分（45.5万円以上48.5万円未満）の<strong>ほぼ中央</strong>にあり、この区分の中では月収が1万円上がると手取りは月{yen(per1man)}増えます。
            賞与がない場合の年収は564万円です。以下の内訳・比較表は年収換算（564万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収45万〜49万円の手取り（早見表）"
      compare={[450000, 460000, 470000, 480000, 490000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className="p-3 text-right">標準報酬月額</th>
                  <th className="p-3 text-right">手取り（40歳未満）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（40〜64歳）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.o.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの標準報酬月額と手取り月額（40歳未満・40〜64歳）です（当サイト試算・賞与なし）。
            区分が変わる45.4万円→45.5万円と48.4万円→48.5万円で、月収が増えても手取りが減る逆転が起きています。境目の詳しい説明は
            <Link href="/knowledge/gesshu-45man-tedori/" className="text-teal font-bold hover:underline">月収45万円の手取り</Link>と
            <Link href="/knowledge/gesshu-48man-tedori/" className="text-teal font-bold hover:underline">月収48万円の手取り</Link>にまとめています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-45man-tedori/", label: "月収45万円の手取り" },
        { href: "/knowledge/gesshu-48man-tedori/", label: "月収48万円の手取り" },
        { href: "/knowledge/gesshu-43man-tedori/", label: "月収43万円の手取り" },
        { href: "/knowledge/gesshu-50man-tedori/", label: "月収50万円の手取り" },
        { href: "/knowledge/salary-45sai/", label: "45歳の平均年収" },
        { href: "/knowledge/shokugyo-nenshu-ranking/", label: "職業別の年収ランキング" },
      ]}
    >
      <h2>40歳になると手取りは月{yen(r.netMonthly - o.netMonthly)}少なくなる</h2>
      <p>
        40歳から64歳までの方（介護保険の第2号被保険者）は、健康保険料と一緒に介護保険料を納めます。介護保険料も標準報酬月額に料率を掛けて計算するため、月収47万円の場合は標準報酬月額47万円が基準になります。
        当サイトの試算（協会けんぽ・令和8年度の料率）で、40歳未満と40〜64歳の内訳を比べました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">項目（月額）</th>
              <th className="p-3 text-right">40歳未満</th>
              <th className="p-3 text-right rounded-tr-lg">40〜64歳</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">健康保険料（介護保険料・子ども・子育て支援金を含む）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.health / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(o.health / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">厚生年金保険料</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.pension / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(o.pension / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">雇用保険料</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.employment / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(o.employment / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">所得税＋住民税</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((r.incomeTax + r.residentTax) / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen((o.incomeTax + o.residentTax) / 12)}</td>
            </tr>
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">手取り</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(o.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        介護保険料の分だけ健康保険料が月{yen((o.health - r.health) / 12)}増えますが、社会保険料控除で所得税と住民税が月{yen((r.incomeTax + r.residentTax - o.incomeTax - o.residentTax) / 12)}下がるため、手取りの減少は月{yen(r.netMonthly - o.netMonthly)}です（当サイト試算）。
        40歳から64歳までの方は、健康保険料率と子ども・子育て支援金率に全国一律の介護保険料率（1.62％）が加わります（
        <a href="https://www.kyoukaikenpo.or.jp/g7/cat330/sb3130/r08/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">全国健康保険協会「令和8年度保険料率のお知らせ」</a>：2026年12月12日確認）。
        また、同じ47万円の区分の中では、月収45.5万円から48.4万円まで社会保険料は雇用保険料の月{yen((high.social - low.social) / 12)}しか増えません。
        45.4万円（44万円の区分）の手取り月{yen(prevTop.netMonthly)}を上回るのは月収{(catchUp / 10000).toFixed(1)}万円からで、48.5万円（50万円の区分）になると手取りは月{yen(nextLow.netMonthly)}と48.4万円の月{yen(high.netMonthly)}より少なくなります。
      </p>

      <h2>45〜49歳の平均月給が47万円前後（45.5万〜48.4万円）の{near.length}職種</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別・年齢階級別の所定内給与額（令和7年6月分・残業代と賞与を含まない月額）で、45〜49歳（男女計）の値が標準報酬月額47万円の区分と同じ範囲に入る職種を並べました。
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
      <p className="text-xs text-text-muted mb-4">
        ※出典：<a href={SHOKUSHU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和7年 賃金構造基本統計調査（職種）第5表（年齢階級別）</a>・
        <a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">（職種）第1表</a>（{SHOKUSHU_CHECKED}取得）。一般労働者・産業計・企業規模10人以上・男女計。年間賞与などは令和6年1年間の額。45〜49歳に該当者がいる{withAge.length}職種が対象です。
      </p>
      <p className="mb-10">
        45〜49歳で所定内給与額が48.5万円以上の職種は{withAge.length}職種中{over}職種です。上の{near.length}職種は営業職・技術者・事務職・教員・発電員などにまたがっています。
        一方、25〜29歳で所定内給与額が45.5万円以上の職種は{young.length}職種（{young.map((x) => `${x.k} ${x.a2529![0].toFixed(1)}千円`).join("、")}）にとどまり、20代で月収47万円に届く職種は限られます。
        ただし、所定内給与額は労働者数で平均した値で、企業規模や地域によって差があります。
        転職で月収を上げたい場合の進め方は<Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link>、年収アップの実績を公表している転職エージェントは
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
              <td className="p-3">2年目の6月以降（前年も月収47万円）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれるため（総務省 個人住民税）、前年に所得がない状態で月収47万円の仕事に就いた場合、2年目の6月から手取りが月{yen(firstYear - r.netMonthly)}少なくなります。
        転職の場合は前年の勤め先の所得で住民税がかかるため、この差は生じません。
      </p>
    </TakeHomePage>
  );
}
