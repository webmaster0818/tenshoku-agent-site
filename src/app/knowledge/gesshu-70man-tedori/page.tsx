import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, shareAbove, shareBand, yen } from "@/data/take-home";

const MONTHLY = 700000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);
const table = [650000, 680000, 694000, 695000, 700000, 720000, 729000, 730000, 750000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
const t = (m: number) => table.find((x) => x.m === m)!.r;
const firstYear = (r.net + r.residentTax) / 12;

// 雇用保険の基本手当日額の最高額（令和8年8月1日以降・厚生労働省 報道発表 令和8年7月31日）
const CHECKED = "2026年12月14日";
const KIHON_URL = "https://www.mhlw.go.jp/content/11607000/001729233.pdf";
const DAYS_URL = "https://www.hellowork.mhlw.go.jp/insurance/insurance_benefitdays.html";
const BASIC_URL = "https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html";
// 賃金日額＝離職前6か月の賃金合計÷180。月給が一定なら月給÷30
const wageDaily = Math.floor((MONTHLY * 6) / 180);
// 60歳未満は賃金日額13,490円超で給付率50%。最高額÷50%を超える賃金日額は最高額で頭打ち
const caps = [
  { age: "30歳未満", max: 7450, rate: 0.5 },
  { age: "30歳以上45歳未満", max: 8270, rate: 0.5 },
  { age: "45歳以上60歳未満", max: 9110, rate: 0.5 },
].map((c) => {
  const capWage = c.max / c.rate;
  return { ...c, capWage, capMonthly: capWage * 30, d30: c.max * 30, r30: (c.max * 30) / r.netMonthly };
});
const c3044 = caps[1];
const SHORT_LIMIT = 484121; // 育児時短就業給付金の支給限度額（令和8年8月1日以降）

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-70man-tedori/" },
  title: `月収70万円の手取りは${NET}【2026年・令和8年の税制で試算】失業手当は年齢ごとの上限で1日${c3044.max.toLocaleString("ja-JP")}円まで`,
  description: `額面の月収70万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}です。手取りが逆転する境目と、令和8年8月改定の基本手当日額の上限で計算した失業手当の目安も掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月収70万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月収70万円の手取りと内訳、退職した場合の基本手当（失業手当）の上限を試算・整理しています。",
  },
};

const faq = [
  {
    q: "月収70万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収70万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。厚生年金保険料は標準報酬月額の上限65万円で計算されます。`,
  },
  {
    q: "月収70万円で退職したら失業手当はいくらですか？",
    a: `賞与なし・月収70万円が離職前6か月続いた場合、賃金日額は${yen(wageDaily)}で、基本手当日額は年齢ごとの最高額（令和8年8月1日以降：30歳未満${yen(caps[0].max)}、30〜44歳${yen(caps[1].max)}、45〜59歳${yen(caps[2].max)}）で頭打ちになります（厚生労働省 令和8年7月31日発表）。30〜44歳の30日分は${yen(c3044.d30)}です（当サイト計算）。`,
  },
  {
    q: "月収70万円は年収でいくらですか？",
    a: `賞与がない場合の年収は840万円です。国税庁「令和7年分 民間給与実態統計調査」では、年収800万円超900万円以下の人は1年を通じて勤務した給与所得者の${shareBand(8)}、800万円を超える人は${shareAbove(800)}です（当サイトで計算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-70man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収70万円の手取り"
      h1={`月収70万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月収70万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>が目安です（賞与なし・独身・東京都・協会けんぽ）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収70万円は、厚生年金保険料がすでに上限（標準報酬月額65万円）で計算される水準です。退職した場合の雇用保険の基本手当（失業手当）も、賃金日額が年齢ごとの上限を超えるため、
            <strong>30〜44歳では1日{yen(c3044.max)}で頭打ち</strong>になります（令和8年8月1日以降）。
            賞与がない場合の年収は840万円です。以下の内訳・比較表は年収換算（840万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収60万〜80万円の手取り（早見表）"
      compare={[600000, 650000, 700000, 750000, 800000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className="p-3 text-right">標準報酬月額（健康保険）</th>
                  <th className="p-3 text-right">健康保険料（月額）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.health / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの健康保険の標準報酬月額・健康保険料・手取り月額です（当サイト試算・40歳未満・賞与なし）。
            この範囲では厚生年金保険料はいずれも月{yen(r.pension / 12)}（上限）です。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-65man-tedori/", label: "月収65万円の手取り" },
        { href: "/knowledge/gesshu-75man-tedori/", label: "月収75万円の手取り" },
        { href: "/knowledge/gesshu-80man-tedori/", label: "月収80万円の手取り" },
        { href: "/knowledge/tedori-800man/", label: "年収800万円の手取り" },
        { href: "/knowledge/tedori-280man/", label: "年収280万円の手取り（失業手当の計算例）" },
        { href: "/knowledge/kaisha-yamekata/", label: "会社の辞め方" },
      ]}
    >
      <h2>月収69.4万円→69.5万円、72.9万円→73万円で手取りが逆転する</h2>
      <p className="mb-10">
        健康保険の標準報酬月額は、報酬月額69.5万円以上73万円未満が71万円、73万円以上77万円未満が75万円の区分です（
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
        厚生年金はすでに上限のため、境目で上がるのは健康保険料だけです。月収69.4万円から69.5万円に上がると手取りは月{yen(t(694000).netMonthly - t(695000).netMonthly)}、
        72.9万円から73万円に上がると月{yen(t(729000).netMonthly - t(730000).netMonthly)}少なくなります（当サイト試算）。
        なお、月収70.9万円（年収850.8万円）を超えると所得税の基礎控除が67万円から62万円に下がります。この境目は<Link href="/knowledge/gesshu-75man-tedori/" className="text-teal font-bold hover:underline">月収75万円の手取り</Link>で計算しています。
      </p>

      <h2>月収70万円で退職した場合の失業手当（基本手当）は上限で頭打ち</h2>
      <p>
        雇用保険の基本手当日額は、離職前6か月の賃金（賞与を除く）の合計を180で割った「賃金日額」に、60歳未満では80〜50%の給付率を掛けて計算します（
        <a href={BASIC_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">ハローワークインターネットサービス 基本手当について</a>）。
        ただし基本手当日額には年齢ごとの最高額があり、厚生労働省は令和8年8月1日から次の額に引き上げました（
        <a href={KIHON_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「雇用保険の基本手当日額の変更」令和8年7月31日</a>）。
        月収70万円が6か月続いた場合の賃金日額は{yen(wageDaily)}で、60歳未満のどの年齢でも最高額に届きます。
      </p>
      <div className="overflow-x-auto mb-4 mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">離職時の年齢</th>
              <th className="p-3 text-right">基本手当日額の最高額</th>
              <th className="p-3 text-right">頭打ちになる月収（目安）</th>
              <th className="p-3 text-right">30日分</th>
              <th className="p-3 text-right rounded-tr-lg">在職中の手取りに対する割合</th>
            </tr>
          </thead>
          <tbody>
            {caps.map((c) => (
              <tr key={c.age} className={`border-b border-gray-100 ${c === c3044 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{c.age}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(c.max)}</td>
                <td className="p-3 text-right whitespace-nowrap">{(c.capMonthly / 10000).toLocaleString("ja-JP", { maximumFractionDigits: 2 })}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(c.d30)}</td>
                <td className="p-3 text-right whitespace-nowrap">約{Math.round(c.r30 * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※最高額は厚生労働省の報道発表（令和8年7月31日・令和8年8月1日以降）。60歳未満で賃金日額13,490円を超える部分の給付率は50%のため、「頭打ちになる月収」は最高額÷50%×30日で当サイトが計算した目安です（賞与なし・離職前6か月の月給が一定の場合）。
        在職中の手取りは月収70万円・40歳未満の試算{yen(r.netMonthly)}と比べています。60歳以上65歳未満の最高額は{yen(7830)}で、給付率の区分が異なるため表から除いています。{CHECKED}確認。
      </p>
      <p className="mb-4">
        30〜44歳では月収約{(c3044.capMonthly / 10000).toLocaleString("ja-JP", { maximumFractionDigits: 2 })}万円を超えると、それ以上月収が高くても基本手当日額は{yen(c3044.max)}で変わりません。
        月収70万円の人が受け取る基本手当は30日分で{yen(c3044.d30)}で、在職中の手取りの約{Math.round(c3044.r30 * 100)}%です（当サイト計算）。
        自己都合で被保険者期間が1年以上10年未満の場合、所定給付日数は90日で、合計は{yen(c3044.max * 90)}です（
        <a href={DAYS_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">ハローワークインターネットサービス 基本手当の所定給付日数</a>）。
      </p>
      <p className="mb-10">
        同じ発表では、育児のために時短勤務をした場合の育児時短就業給付金の支給限度額も{yen(SHORT_LIMIT)}に引き上げられました。支給対象月に支払われた賃金がこの額以上の場合、育児時短就業給付金は支給されません（厚生労働省 令和8年7月31日発表 別添1）。
        月収が高い人ほど、退職や休業の期間に受け取れる給付の割合は小さくなります。月収70万円前後で転職する場合は、退職前に次の職場を決めておくと収入が途切れません。
        年収800万円以上の求人を扱う転職サービスは<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス転職エージェントの比較</Link>、
        退職の手続きは<Link href="/knowledge/kaisha-yamekata/" className="text-teal font-bold hover:underline">会社の辞め方</Link>にまとめています。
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
              <td className="p-3">前年も月収70万円の場合（6月以降）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれます（総務省 個人住民税）。前年の所得が低い状態から月収70万円の仕事に転職した場合、翌年6月から住民税が月{yen(r.residentTax / 12)}程度に増え、手取りが減ります。
      </p>
    </TakeHomePage>
  );
}
