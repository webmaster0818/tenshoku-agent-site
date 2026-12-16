import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { calcTakeHome, yen, pct } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/bonus-80man-tedori/" },
  title: "ボーナス80万円の手取りは約57万〜65万円【2026年・令和8年分の算出率の表で試算】大手企業・国家公務員の賞与との比較",
  description:
    "額面80万円のボーナスの手取りを、国税庁の賞与の算出率の表（令和8年分）と協会けんぽ東京支部の令和8年度料率で試算しました。40歳未満・扶養なしで前月の給与が月30万円以下なら約65.5万円です。前月の給与別の早見表と、経団連の大手企業業種別の夏季賞与・国家公務員の賞与との比較も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ボーナス80万円の手取りは約57万〜65万円【2026年】",
    description: "令和8年分の算出率の表と保険料率で、ボーナス80万円の手取りを前月の給与別に試算しています。",
  },
};

const BONUS = 800000;
const CHECKED = "2026年12月12日";

// 国税庁「賞与に対する源泉徴収税額の算出率の表（令和8年分）」甲欄・扶養親族等0人
// [前月の社会保険料等控除後の給与等の金額の上限（千円・未満）, 率（%）]
const RATE0: [number, number][] = [
  [82, 0], [94, 2.042], [260, 4.084], [309, 6.126], [342, 8.168], [372, 10.21], [402, 12.252], [433, 14.294],
  [520, 16.336], [605, 18.378], [684, 20.42], [715, 22.462], [752, 24.504], [795, 26.546], [854, 28.588],
  [922, 30.63], [1318, 32.672], [1521, 35.735], [2621, 38.798], [3495, 41.861], [Infinity, 45.945],
];
const rateOf = (prevYen: number) => {
  const k = Math.floor(prevYen / 1000);
  for (const [lim, r] of RATE0) if (k < lim) return r;
  return 45.945;
};

// 賞与の社会保険料（標準賞与額＝賞与額の1,000円未満切り捨て・労働者負担）
function bonusSocial(over40: boolean) {
  const std = Math.floor(BONUS / 1000) * 1000;
  const health = Math.round(std * ((0.0985 + 0.0023 + (over40 ? 0.0162 : 0)) / 2));
  const pension = Math.round(std * (0.183 / 2));
  const employment = Math.round(BONUS * 0.005);
  return { health, pension, employment, total: health + pension + employment };
}

function calc(monthly: number, over40 = false) {
  const prev = monthly - calcTakeHome(monthly * 12, over40).social / 12;
  const s = bonusSocial(over40);
  const rate = rateOf(prev);
  const tax = Math.floor(((BONUS - s.total) * rate) / 100);
  return { monthly, prev, rate, s, tax, net: BONUS - s.total - tax };
}

const months = [200000, 250000, 300000, 350000, 400000, 450000, 500000, 600000];
const rows = months.map((m) => calc(m));
const rows40 = months.map((m) => calc(m, true));
const base = calc(300000);
const base40 = calc(300000, true);

// 厚生労働省「毎月勤労統計調査 2026（令和8）年9月分結果速報等」特別集計（2026年夏季賞与・調査産業計）
const MK_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2609p/2609p.html";
// 日本経済団体連合会「2026年夏季賞与・一時金 大手企業業種別妥結結果［最終集計］（加重平均）」2026年8月6日
const KD_URL = "https://www.keidanren.or.jp/policy/2026/044.pdf";
const KD25_URL = "https://www.keidanren.or.jp/policy/2025/089.pdf";
// 内閣官房内閣人事局 報道資料（一般職国家公務員・管理職を除く行政職職員・成績標準者）
const CAS_SUMMER_URL = "https://www.cas.go.jp/jp/gaiyou/jimu/jinjikyoku/pdf/20260630_bonus_lec.pdf";
const CAS_WINTER_URL = "https://www.cas.go.jp/jp/gaiyou/jimu/jinjikyoku/pdf/20261210_bonasu.pdf";
// n=集計社数 v=妥結額（円）g=対前年増減率（%）。(従)は従業員平均の数値を含む業種。2社以下の業種と伏せ字の業種は除く
const kd = [
  { name: "建設", n: 3, v: 2026633, g: 59.59, ju: true },
  { name: "造船", n: 11, v: 1290002, g: 9.97 },
  { name: "食品", n: 8, v: 1220637, g: 8.41 },
  { name: "機械金属", n: 3, v: 1163829, g: -5.49 },
  { name: "電機", n: 11, v: 1142071, g: 6.94, ju: true },
  { name: "自動車", n: 11, v: 1140775, g: 5.86 },
  { name: "商業", n: 3, v: 1132306, g: -3.56, ju: true },
  { name: "非鉄・金属", n: 12, v: 1125131, g: 21.64 },
  { name: "化学", n: 29, v: 1064476, g: 4.81 },
  { name: "繊維", n: 14, v: 948339, g: 4.88 },
  { name: "鉄道", n: 14, v: 948290, g: 5.43, ju: true },
  { name: "ゴム", n: 4, v: 946646, g: 5.74 },
  { name: "電力", n: 8, v: 934729, g: 3.61 },
  { name: "鉄鋼", n: 8, v: 895403, g: -3.84 },
  { name: "情報通信", n: 4, v: 882669, g: -0.18 },
  { name: "セメント", n: 6, v: 878041, g: 6.76 },
  { name: "紙・パルプ", n: 6, v: 740345, g: 1.43 },
];

const faq = [
  {
    q: "ボーナス80万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・扶養なし・40歳未満の前提で、前月の給与が月30万円以下なら手取りは${yen(base.net)}です（当サイト試算）。前月の給与が高いほど所得税の率が上がり、月40万円では${yen(rows[4].net)}、月50万円では${yen(rows[6].net)}になります。40〜64歳は介護保険料が加わり、前月の給与が月30万円の場合で${yen(base40.net)}です。`,
  },
  {
    q: "ボーナス80万円から引かれるものは何ですか？",
    a: `40歳未満の場合、健康保険料（子ども・子育て支援金を含む）${yen(base.s.health)}、厚生年金保険料${yen(base.s.pension)}、雇用保険料${yen(base.s.employment)}の合計${yen(base.s.total)}と、所得税（復興特別所得税を含む）です。所得税は「賞与の額－社会保険料」に、前月の給与で決まる率を掛けて計算します（国税庁 No.2523）。`,
  },
  {
    q: "ボーナス80万円は大手企業の平均と比べて多いですか？",
    a: "経団連が集計した大手企業（原則従業員500人以上）の2026年夏季賞与の総平均は1,042,537円で、80万円はその約77%の水準です。業種別では紙・パルプ（740,345円）が80万円を下回り、セメント・情報通信・鉄鋼は80万円台でした。一方、事業所規模5人以上の全体の平均（毎月勤労統計調査・2026年夏季 448,765円）と比べると約1.8倍です。",
  },
  {
    q: "ボーナスから住民税は引かれますか？",
    a: "会社員の住民税は、前年の所得をもとに決まった年税額を6月から翌年5月までの12回に分けて毎月の給与から差し引く特別徴収が原則のため（地方税法 第321条の5）、ボーナスからは通常差し引かれません。ただし、ボーナスの額は翌年度の住民税の計算に含まれます。",
  },
  {
    q: "ボーナスで引かれた所得税は戻ってきますか？",
    a: "ボーナスから差し引かれる所得税は、算出率の表による概算の前払いです。1年間の給与・賞与の合計で年税額を計算し直す年末調整で精算されるため、扶養や保険料控除の状況によっては還付または追加の徴収があります（国税庁「令和8年分 年末調整のしかた」）。",
  },
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ボーナス80万円の手取り" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ボーナス80万円の手取りは約57万〜65万円【2026年・令和8年分の算出率の表で試算】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: yen(base.net), l: "手取り（前月の給与30万円・40歳未満）" },
              { v: yen(base.s.total), l: "社会保険料の合計（40歳未満）" },
              { v: yen(base.tax), l: "所得税（前月の給与30万円）" },
              { v: pct(base.net / BONUS), l: "賞与額に対する手取りの割合" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <div className="text-text-secondary leading-relaxed">
            <p>
              額面80万円のボーナスの手取りは、<strong>40歳未満・扶養なしで、前月の給与が月30万円以下なら{yen(base.net)}（約65.5万円）</strong>です。
              社会保険料{yen(base.s.total)}は前月の給与にかかわらず同じですが、所得税は前月の給与で率が決まるため、月50万円では手取りが{yen(rows[6].net)}になります。
            </p>
            <p className="mt-2">
              厚生労働省「毎月勤労統計調査」による2026年夏季賞与の労働者一人平均賞与額は448,765円（事業所規模5人以上）で、80万円はこれを約35万円上回ります。一方、日本経済団体連合会（経団連）が集計した大手企業の2026年夏季賞与の総平均は1,042,537円で、80万円はこれを約24万円下回る水準です。
            </p>
          </div>
          <p className="text-xs text-text-muted mt-3">
            試算の前提：東京都在住・協会けんぽ加入・扶養親族等0人・「給与所得者の扶養控除等申告書」を提出済み・一般の事業・前月に給与の支払があり、賞与が前月の給与の10倍以下。
            国税庁の算出率の表・経団連・内閣人事局の資料は{CHECKED}、毎月勤労統計調査は2026年12月1日、日本年金機構・協会けんぽ・厚生労働省の保険料率は2026年11月23日に公表資料で確認し、当サイトで計算しています。
          </p>
        </div>

        <h2>ボーナス80万円の手取りの内訳</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目（前月の給与30万円の場合）</th>
                <th className="p-3 text-right">40歳未満</th>
                <th className="p-3 text-right rounded-tr-lg">40〜64歳（介護保険あり）</th>
              </tr>
            </thead>
            <tbody>
              {[
                { l: "賞与の額（額面）", a: yen(BONUS), b: yen(BONUS) },
                { l: "健康保険料（標準賞与額80万円）", a: yen(base.s.health), b: yen(base40.s.health) },
                { l: "厚生年金保険料（標準賞与額80万円）", a: yen(base.s.pension), b: yen(base40.s.pension) },
                { l: "雇用保険料", a: yen(base.s.employment), b: yen(base40.s.employment) },
                { l: "社会保険料の合計", a: yen(base.s.total), b: yen(base40.s.total) },
                { l: `所得税（率 ${base.rate}%）`, a: yen(base.tax), b: yen(base40.tax) },
                { l: "住民税", a: "0円", b: "0円" },
              ].map((x) => (
                <tr key={x.l} className="border-b border-gray-100">
                  <td className="p-3">{x.l}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.a}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.b}</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">手取り</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(base.net)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(base40.net)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※賞与の健康保険料・厚生年金保険料は、賞与額の1,000円未満を切り捨てた「標準賞与額」に料率を掛けた額の折半です（日本年金機構）。健康保険は協会けんぽ東京支部の令和8年度料率9.85%と子ども・子育て支援金率0.23%、40〜64歳は介護保険料率1.62%を加えています。厚生年金は18.3%、雇用保険は賞与額の0.5%（一般の事業・労働者負担）です。
          加入する健康保険組合や業種によって実際の金額は変わります。目安としてご覧ください。
        </p>

        <h2>前月の給与で変わるボーナス80万円の手取り（早見表）</h2>
        <p>
          ボーナスから差し引く所得税は、「賞与の額－社会保険料」に、算出率の表で決まる率を掛けて求めます。率は前月の給与（社会保険料等を差し引いた後の額）と扶養親族等の数で決まります（国税庁 No.2523）。扶養親族等0人の場合は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">前月の給与（額面）</th>
                <th className="p-3 text-right">社会保険料控除後</th>
                <th className="p-3 text-right">算出率</th>
                <th className="p-3 text-right">所得税</th>
                <th className="p-3 text-right">手取り（40歳未満）</th>
                <th className="p-3 text-right rounded-tr-lg">手取り（40〜64歳）</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x, i) => (
                <tr key={x.monthly} className={`border-b border-gray-100 ${x.monthly === 300000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{(x.monthly / 10000).toLocaleString("ja-JP")}万円</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.prev)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.rate}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.tax)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.net)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(rows40[i].net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※前月の給与の社会保険料は、当サイトの月給別の手取り試算と同じ前提（標準報酬月額による計算・40〜64歳の列は介護保険料を含む）で計算しています。出典：
          <a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/15-16.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">国税庁「賞与に対する源泉徴収税額の算出率の表（令和8年分）」</a>。{CHECKED}確認。
        </p>
        <p className="mb-10">
          扶養親族等0人では、前月の社会保険料等控除後の給与が9.4万円以上26万円未満の場合の率は4.084%で、額面の月給でおおむね30万円程度までが同じ率です（当サイト試算）。
          扶養親族等の数が多いほど同じ率が適用される給与の範囲が上がり、たとえば扶養親族等2人では14.3万円以上27.6万円未満が2.042%です。
          なお、前月に給与の支払がない場合や、賞与（社会保険料控除後）が前月の給与（同）の10倍を超える場合は、月額表を使う別の計算方法になります（国税庁 No.2523）。
        </p>

        <h2>ボーナスから住民税が引かれない理由</h2>
        <p className="mb-10">
          会社員の住民税は、前年の所得をもとに市区町村が決めた年税額を、6月から翌年5月までの12回に分けて毎月の給与から差し引く「特別徴収」が原則です（
          <a href="https://laws.e-gov.go.jp/law/325AC0000000226" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">地方税法 第321条の5</a>）。
          そのため、ボーナスの明細には住民税の控除がありません。一方、今年受け取ったボーナスは翌年度の住民税の計算に含まれ、翌年6月以降の毎月の給与から差し引かれる住民税が増えます。
          賞与の健康保険料には年度の累計573万円、厚生年金保険料には1か月150万円の標準賞与額の上限があり（
          <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「従業員に賞与を支給したときの手続き」</a>）、80万円のボーナスはいずれも上限に届きません。
        </p>

        <h2>大手企業の業種別の夏季賞与と比べた80万円の水準</h2>
        <p>
          経団連は、原則として従業員500人以上の大手企業を対象に、夏季賞与の妥結額を業種別に集計しています。2026年夏季（最終集計・163社）の妥結額を高い順に並べ、80万円を下回る業種を色付けしています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">業種</th>
                <th className="p-3 text-right">集計社数</th>
                <th className="p-3 text-right">妥結額（加重平均）</th>
                <th className="p-3 text-right">80万円との差</th>
                <th className="p-3 text-right rounded-tr-lg">対前年増減率</th>
              </tr>
            </thead>
            <tbody>
              {kd.map((x) => (
                <tr key={x.name} className={`border-b border-gray-100 ${x.v < BONUS ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.name}{x.ju ? "（※）" : ""}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.n}社</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v >= BONUS ? "+" : "−"}{yen(Math.abs(x.v - BONUS))}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.g > 0 ? "+" : ""}{x.g.toFixed(2)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100">
                <td className="p-3">製造業平均</td>
                <td className="p-3 text-right whitespace-nowrap">126社</td>
                <td className="p-3 text-right whitespace-nowrap">1,093,629円</td>
                <td className="p-3 text-right whitespace-nowrap">+293,629円</td>
                <td className="p-3 text-right whitespace-nowrap">+6.23%</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">非製造業平均</td>
                <td className="p-3 text-right whitespace-nowrap">37社</td>
                <td className="p-3 text-right whitespace-nowrap">941,145円</td>
                <td className="p-3 text-right whitespace-nowrap">+141,145円</td>
                <td className="p-3 text-right whitespace-nowrap">+8.96%</td>
              </tr>
              <tr className="border-b border-gray-100 font-bold">
                <td className="p-3">総平均</td>
                <td className="p-3 text-right whitespace-nowrap">163社</td>
                <td className="p-3 text-right whitespace-nowrap">1,042,537円</td>
                <td className="p-3 text-right whitespace-nowrap">+242,537円</td>
                <td className="p-3 text-right whitespace-nowrap">+7.04%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={KD_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本経済団体連合会「2026年夏季賞与・一時金 大手企業業種別妥結結果［最終集計］（加重平均）」</a>（2026年8月6日公表）。{CHECKED}確認。
          集計社数が2社以下の業種（印刷・航空・金融・保険など）は掲載していません。（※）の業種は従業員平均の数値を含みます。増減率は前年の公表値との比較で、前年と集計社数が異なるため、建設（3社・前年2社）のように社数の少ない業種は増減率が大きく振れます。
        </p>
        <p className="mb-4">
          2026年夏季の大手企業の妥結額が80万円を下回ったのは、掲載した17業種のうち紙・パルプ（740,345円）だけで、セメント（878,041円）、情報通信（882,669円）、鉄鋼（895,403円）も80万円台にとどまります。
          大手企業の総平均（1,042,537円）と比べると、80万円は約77%の水準です（当サイト計算）。同じ経団連の集計で2025年年末賞与の総平均は1,004,841円（164社）でした（<a href={KD25_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2025年年末賞与・一時金 大手企業業種別妥結結果</a>）。
        </p>
        <p className="mb-10">
          この集計は大手企業の組合員などを対象とした妥結額で、中小企業を含む全体の平均ではありません。事業所規模5人以上の全体の平均（毎月勤労統計調査・2026年夏季 448,765円）と比べると、80万円は約1.8倍の水準です。
        </p>

        <h2>国家公務員のボーナスとの比較</h2>
        <p>
          内閣人事局は、一般職国家公務員（管理職を除く行政職職員・成績標準者）の期末・勤勉手当の平均支給額を公表しています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">支給時期</th>
                <th className="p-3 text-right">平均支給額</th>
                <th className="p-3 text-right">支給月数</th>
                <th className="p-3 text-right">平均給与額</th>
                <th className="p-3 text-right rounded-tr-lg">平均年齢</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3"><a href={CAS_SUMMER_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2026年6月期（夏）</a></td>
                <td className="p-3 text-right whitespace-nowrap">約738,500円</td>
                <td className="p-3 text-right whitespace-nowrap">2.285月</td>
                <td className="p-3 text-right whitespace-nowrap">約323,200円</td>
                <td className="p-3 text-right whitespace-nowrap">32.9歳</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3"><a href={CAS_WINTER_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">2026年12月期（冬）</a></td>
                <td className="p-3 text-right whitespace-nowrap">約783,600円</td>
                <td className="p-3 text-right whitespace-nowrap">2.335月</td>
                <td className="p-3 text-right whitespace-nowrap">約335,600円</td>
                <td className="p-3 text-right whitespace-nowrap">32.7歳</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          2026年冬の国家公務員の平均支給額（約78.4万円）は、80万円に近い水準です。平均給与額（俸給・扶養手当・地域手当等）約33.6万円の2.335か月分にあたり、前年同期の約74.6万円から約5.0%増えています。
          支給月数は令和8年の人事院勧告に基づく給与法の改正で年間4.65月分から4.70月分に引き上げられました。月給が30万円台で80万円のボーナスを受け取る場合、年間の賞与は月給の5か月分前後になる計算です（当サイト計算・夏冬が同額の場合）。
          賞与を含めた年収で転職先を比べる場合は<Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link>、年収アップの実績を公表している転職エージェントは<Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          {[
            { href: "/knowledge/bonus-100man-tedori/", label: "ボーナス100万円の手取り" },
            { href: "/knowledge/bonus-90man-tedori/", label: "ボーナス90万円の手取り" },
            { href: "/knowledge/bonus-70man-tedori/", label: "ボーナス70万円の手取り" },
            { href: "/knowledge/nenshu-500man-shokugyo/", label: "年収500万円の職業" },
            { href: "/knowledge/bonus-40man-tedori/", label: "ボーナス40万円の手取り" },
            { href: "/knowledge/gesshu-46man-tedori/", label: "月収46万円の手取り" },
            { href: "/knowledge/tedori-500man/", label: "年収500万円の手取り" },
            { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
            { href: "/knowledge/shoukyu-heikin/", label: "昇給の平均額" },
          ].map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="text-teal font-bold hover:underline">{r.label}</Link>
            </li>
          ))}
        </ul>

        <h2>出典・計算に使用した資料</h2>
        <p className="text-sm text-text-secondary">国税庁の算出率の表・経団連・内閣人事局の資料は{CHECKED}、毎月勤労統計調査は2026年12月1日、保険料率と法令は2026年11月23日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1 mb-4">
          {[
            { label: "国税庁 No.2523 賞与に対する源泉徴収", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2523.htm" },
            { label: "国税庁 賞与に対する源泉徴収税額の算出率の表（令和8年分）", url: "https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/15-16.pdf" },
            { label: "日本年金機構 従業員に賞与を支給したときの手続き（標準賞与額・上限）", url: "https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html" },
            { label: "協会けんぽ 令和8年度 都道府県単位保険料率（東京都 9.85%）", url: "https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08" },
            { label: "協会けんぽ 令和8年度保険料率のお知らせ（介護保険料率 1.62%・子ども・子育て支援金率 0.23%）", url: "https://www.kyoukaikenpo.or.jp/g7/cat330/sb3130/r08/" },
            { label: "厚生労働省 令和8年度 雇用保険料率のご案内（一般の事業・労働者負担 5/1,000）", url: "https://www.mhlw.go.jp/content/001692566.pdf" },
            { label: "e-Gov法令検索 地方税法 第321条の5（給与所得に係る特別徴収税額の徴収）", url: "https://laws.e-gov.go.jp/law/325AC0000000226" },
            { label: "厚生労働省 毎月勤労統計調査 2026（令和8）年9月分結果速報等（2026年夏季賞与）", url: MK_URL },
            { label: "日本経済団体連合会 2026年夏季賞与・一時金 大手企業業種別妥結結果［最終集計］（2026年8月6日）", url: KD_URL },
            { label: "日本経済団体連合会 2025年年末賞与・一時金 大手企業業種別妥結結果（2025年12月24日）", url: KD25_URL },
            { label: "内閣官房内閣人事局 令和8年6月期の期末・勤勉手当を国家公務員に支給（2026年6月30日）", url: CAS_SUMMER_URL },
            { label: "内閣官房内閣人事局 令和8年12月期の期末・勤勉手当を国家公務員に支給（2026年12月10日）", url: CAS_WINTER_URL },
            { label: "人事院 令和8年 給与勧告のポイント（期末・勤勉手当 年間4.65月分→4.70月分）", url: "https://www.jinji.go.jp/content/000017812.pdf" },
          ].map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
