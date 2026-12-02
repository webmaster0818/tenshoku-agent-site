import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, shareAbove, shareBand, yen } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-65man-tedori/" },
  title: "月収65万円の手取りは約48.5万円【2026年・令和8年の税制で試算】厚生年金保険料が上限に届く月収",
  description:
    "額面の月収65万円の手取りを令和8年分の税制と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満・賞与なしで月約48.5万円（約74.6%）です。厚生年金保険料が上限に届く境目、月収63.4万円より手取りが減る理由、平均月給が60万円を超える職種も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "月収65万円の手取りは約48.5万円【2026年】",
    description: "令和8年の税制・保険料率で、額面の月収65万円の手取りと内訳、厚生年金保険料の上限との関係、平均月給が60万円を超える職種を試算・整理しています。",
  },
};

const MONTHLY = 650000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const firstYear = (r.net + r.residentTax) / 12;
const b1 = calcTakeHome(634000 * 12);
const b2 = calcTakeHome(635000 * 12);
const c1 = calcTakeHome(664000 * 12);
const c2 = calcTakeHome(665000 * 12);
const table = [600000, 620000, 634000, 635000, 650000, 664000, 665000, 700000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 職種別の所定内給与額（令和7年 賃金構造基本統計調査・千円）
const over600 = SHOKUSHU.filter((x) => x.t[0] >= 600).sort((a, b) => b.t[0] - a.t[0]);
const over650b = SHOKUSHU.filter((x) => x.a4549 && x.a4549[0] >= 650).sort((a, b) => (b.a4549?.[0] ?? 0) - (a.a4549?.[0] ?? 0));
const n65 = SHOKUSHU.filter((x) => x.t[0] >= 650).length;

const faq = [
  {
    q: "月収65万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収65万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "月収65万円は厚生年金保険料の上限ですか？",
    a: `はい。厚生年金の標準報酬月額は65万円が上限で、報酬月額63.5万円以上はすべて65万円で計算します（日本年金機構 厚生年金保険料額表）。月収65万円の厚生年金保険料は月${yen(r.pension / 12)}で、これより月収が上がっても厚生年金保険料は増えません。`,
  },
  {
    q: "月収65万円は年収でいくらですか？",
    a: `賞与がない場合の年収は780万円です。国税庁「令和7年分 民間給与実態統計調査」では、年収700万円超800万円以下の人は1年を通じて勤務した給与所得者の${shareBand(7)}、700万円を超える人は${shareAbove(700)}です（当サイトで計算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-65man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収65万円の手取り"
      h1="月収65万円の手取りは約48.5万円【2026年・令和8年の税制で試算】"
      lead={
        <>
          <p>
            額面の月収65万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（約48.5万円）</strong>が目安です（賞与なし・独身）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収65万円は、<strong>厚生年金保険料が上限（標準報酬月額65万円）に届いた直後の水準</strong>です。上限に届く境目の月収63.5万円では健康保険と厚生年金の区分が同時に上がるため、月収63.4万円より手取りが少なくなります。
            賞与がない場合の年収は780万円です。以下の内訳・比較表は年収換算（780万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収55万〜75万円の手取り（早見表）"
      compare={[550000, 600000, 650000, 700000, 750000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className="p-3 text-right">標準報酬月額（健康保険）</th>
                  <th className="p-3 text-right">厚生年金保険料（月額）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.pension / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの健康保険の標準報酬月額・厚生年金保険料・手取り月額です（当サイト試算・40歳未満・賞与なし）。
            月収63.5万円以上では厚生年金保険料が月{yen(r.pension / 12)}で変わらなくなります。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-60man-tedori/", label: "月収60万円の手取り" },
        { href: "/knowledge/gesshu-80man-tedori/", label: "月収80万円の手取り" },
        { href: "/knowledge/gesshu-90man-tedori/", label: "月収90万円の手取り" },
        { href: "/knowledge/tedori-800man/", label: "年収800万円の手取り" },
        { href: "/knowledge/nenshu-800man-shokugyo/", label: "年収800万円の職業" },
        { href: "/knowledge/shokugyo-nenshu-ranking/", label: "職業別の年収ランキング" },
      ]}
    >
      <h2>月収63.4万円と63.5万円で手取りが逆転する</h2>
      <p>
        報酬月額63.5万円以上は、健康保険では標準報酬月額65万円の区分（63.5万円以上66.5万円未満）に入り、厚生年金でも上限の65万円で計算されます（
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>・
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/20200825.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構 厚生年金保険料額表</a>）。
        月収63.4万円までは両方とも62万円の区分のため、境目を越えると健康保険料と厚生年金保険料が同時に上がります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
              <th className="p-3 text-right">健康保険料（月額）</th>
              <th className="p-3 text-right">厚生年金保険料（月額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
            </tr>
          </thead>
          <tbody>
            {[{ m: 634000, x: b1 }, { m: 635000, x: b2 }, { m: 664000, x: c1 }, { m: 665000, x: c2 }].map(({ m, x }) => (
              <tr key={m} className="border-b border-gray-100">
                <td className="p-3">{(m / 10000).toLocaleString("ja-JP")}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.health / 12)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.pension / 12)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.netMonthly)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        月収63.5万円は63.4万円より手取りが月{yen(b1.netMonthly - b2.netMonthly)}少なくなります（当サイト試算・40歳未満）。
        一方、次の境目の月収66.5万円（健康保険が68万円の区分に上がる）では、厚生年金保険料はすでに上限のため上がらず、手取りの減少は月{yen(c1.netMonthly - c2.netMonthly)}にとどまります。
      </p>
      <p className="mb-10">
        標準報酬月額は、4月〜6月に支払われた報酬（残業代・通勤手当を含む）の平均で決まり、原則として9月から1年間使われます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>：2026年11月25日確認）。
        基本給が63万円台でも、通勤手当や残業代を含めた報酬が63.5万円以上になれば65万円の区分で計算されます。なお、将来の老齢厚生年金も標準報酬月額65万円を上限に計算されるため、上限を超える部分の給与は年金額に反映されません。
      </p>

      <h2>平均の月給が60万円を超える職種（賃金構造基本統計調査）</h2>
      <p>
        厚生労働省「令和7年 賃金構造基本統計調査」の職種別集計（{SHOKUSHU.length}職種）で、所定内給与額（残業代・賞与を含まない6月分の月額）の平均が、全年齢で60万円以上、45〜49歳で65万円以上の職種を並べました。
      </p>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（全年齢・60万円以上）</th>
                <th className="p-3 text-right rounded-tr-lg">所定内給与額</th>
              </tr>
            </thead>
            <tbody>
              {over600.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={`p-3 text-right whitespace-nowrap ${x.t[0] >= 650 ? "bg-teal/10 font-bold text-navy" : ""}`}>{x.t[0].toFixed(1)}千円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（45〜49歳・65万円以上）</th>
                <th className="p-3 text-right rounded-tr-lg">所定内給与額</th>
              </tr>
            </thead>
            <tbody>
              {over650b.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{(x.a4549?.[0] ?? 0).toFixed(1)}千円</td>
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
        （一般労働者・産業計・企業規模10人以上・男女計）。{SHOKUSHU_CHECKED}にe-Statで取得し、当サイトで並べ替えています。全年齢の表は65万円以上の欄を色付けしています。
      </p>
      <p className="mb-10">
        全年齢の平均で月65万円を超えるのは{n65}職種です。45〜49歳ではシステムコンサルタント・設計者も65万円を超えます。管理的職業従事者（課長相当以上の管理職や役員など）の平均は全年齢で591.0千円、45〜49歳で596.6千円で、所定内給与額だけでは月65万円に届きません。
        ただし所定内給与額は残業代や賞与を含まないため、実際の月収は職種や会社によって大きく異なります。年収で比べた順位は<Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の年収ランキング</Link>にまとめています。
        都道府県による水準の違いは<Link href="/knowledge/gunma-heikin-nenshu/" className="text-teal font-bold hover:underline">群馬県の平均年収（47都道府県の順位）</Link>で確認できます。
        月収60万円以上の求人を扱う転職サービスは<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス転職エージェントの比較</Link>、年収400万円以上が対象のスカウト型サービスは<Link href="/review/ambi/" className="text-teal font-bold hover:underline">AMBI（アンビ）の評判</Link>をご覧ください。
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
              <td className="p-3">前年も月収65万円の場合（6月以降）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれます（総務省 個人住民税）。前年の所得が低い状態から月収65万円の仕事に転職した場合、翌年6月から住民税が月{yen(r.residentTax / 12)}程度に増え、手取りが減ります。
      </p>
    </TakeHomePage>
  );
}
