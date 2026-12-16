import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { basicDeduction, calcTakeHome, incomeTaxRaw, pct, residentBasicDeduction, salaryDeduction, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/bonus-90man-tedori/" },
  title: "ボーナス90万円の手取りは約64万〜73万円【2026年・令和8年分の算出率の表で試算】年2回もらう場合の年収と年間手取り",
  description:
    "額面90万円のボーナスの手取りを、国税庁の賞与の算出率の表（令和8年分）と令和8年度の保険料率で試算しました。40歳未満・扶養なしで前月の給与が月30万円なら約73.6万円です。年2回90万円を受け取る場合の年収と年間手取りも月給別に掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ボーナス90万円の手取りは約64万〜73万円【2026年】",
    description: "令和8年分の算出率の表と保険料率で、ボーナス90万円の手取りを前月の給与別に試算しています。",
  },
};

const BONUS = 900000;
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

// 年2回90万円のボーナスを受け取る場合の年収と年間手取り（月給の社会保険料×12＋賞与の社会保険料×2、税は年収で計算）
function year(monthly: number) {
  const annual = monthly * 12 + BONUS * 2;
  const social = calcTakeHome(monthly * 12).social + bonusSocial(false).total * 2;
  const income = annual - salaryDeduction(annual);
  const taxable = Math.max(0, Math.floor((income - social - basicDeduction(income)) / 1000) * 1000);
  const it = Math.floor((incomeTaxRaw(taxable) * 1.021) / 100) * 100;
  const rt = Math.max(0, Math.floor((income - social - residentBasicDeduction(income)) / 1000) * 1000);
  const resident = Math.floor((rt * 0.1 - 2500) / 100) * 100 + 5000;
  return { monthly, annual, social, tax: it + resident, net: annual - social - it - resident };
}
const years = [250000, 300000, 350000, 400000, 450000, 500000].map(year);
const months2 = (m: number) => (BONUS / m).toFixed(1);

const KD_URL = "https://www.keidanren.or.jp/policy/2026/044.pdf";
const MK_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2609p/2609p.html";
const th = "p-3 text-right";
const td = "p-3 text-right whitespace-nowrap";
const ext = "text-teal hover:underline";
const link = "text-teal font-bold hover:underline";

const faq = [
  {
    q: "ボーナス90万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・扶養なし・40歳未満で、前月の給与が月30万円なら${yen(base.net)}です（当サイト試算）。前月の給与が月40万円では${yen(rows[4].net)}、月50万円では${yen(rows[6].net)}になります。40〜64歳は介護保険料が加わり、月30万円の場合で${yen(base40.net)}です。`,
  },
  {
    q: "ボーナス90万円から引かれる社会保険料はいくらですか？",
    a: `40歳未満の場合、健康保険料（子ども・子育て支援金を含む）${yen(base.s.health)}、厚生年金保険料${yen(base.s.pension)}、雇用保険料${yen(base.s.employment)}で、合計${yen(base.s.total)}です。40〜64歳は介護保険料が加わり、合計${yen(base40.s.total)}になります。`,
  },
  {
    q: "ボーナスが年2回90万円だと年収はいくらですか？",
    a: `月給の12か月分に180万円を加えた額です。月給35万円なら年収${(years[2].annual / 10000).toLocaleString("ja-JP")}万円で、年間の手取りは${yen(years[2].net)}が目安です（当サイト試算・40歳未満・扶養なし）。`,
  },
  {
    q: "残業が多かった翌月のボーナスは手取りが減りますか？",
    a: "減ることがあります。ボーナスの所得税率は前月の給与（社会保険料を差し引いた後の額）で決まるため、前月の残業代が多いと率が上がる場合があります。ただし年末調整で1年分の税額に計算し直されるため、年間の税額が増えるわけではありません（国税庁 No.2523）。",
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ボーナス90万円の手取り" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ボーナス90万円の手取りは約64万〜73万円【2026年・令和8年分の算出率の表で試算】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            額面90万円のボーナスの手取りは、<strong>40歳未満・扶養なしで前月の給与が月30万円なら{yen(base.net)}（約73.6万円）</strong>です。
            社会保険料は{yen(base.s.total)}で前月の給与にかかわらず同じですが、所得税の率は前月の給与で決まるため、月60万円では{yen(rows[7].net)}になります。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            年2回90万円を受け取る場合、月給35万円の方の年収は{(years[2].annual / 10000).toLocaleString("ja-JP")}万円、年間の手取りは{yen(years[2].net)}が目安です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            試算の前提：東京都在住・協会けんぽ加入・扶養親族等0人・「給与所得者の扶養控除等申告書」を提出済み・一般の事業・前月に給与の支払があること。
            国税庁の算出率の表は{CHECKED}、保険料率は2026年11月23日に公表資料で確認し、当サイトで計算しています。
          </p>
        </div>

        <h2>前月の給与別 ボーナス90万円の手取り早見表</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">前月の給与（額面）</th>
                <th className={th}>所得税の率</th>
                <th className={th}>所得税</th>
                <th className={th}>手取り（40歳未満）</th>
                <th className={`${th} rounded-tr-lg`}>手取り（40〜64歳）</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x, i) => (
                <tr key={x.monthly} className={`border-b border-gray-100 ${x.monthly === 300000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.monthly / 10000}万円</td>
                  <td className={td}>{x.rate}%</td>
                  <td className={td}>{yen(x.tax)}</td>
                  <td className={td}>{yen(x.net)}</td>
                  <td className={td}>{yen(rows40[i].net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※所得税の率と所得税額は40歳未満の値です。出典：<a href="https://www.nta.go.jp/publication/pamph/gensen/zeigakuhyo2026/data/15-16.pdf" target="_blank" rel="noopener noreferrer" className={ext}>国税庁「賞与に対する源泉徴収税額の算出率の表（令和8年分）」</a>の甲欄・扶養親族等0人。扶養親族等がいる方は率が下がり、手取りが増える場合があります。
        </p>

        <h2>ボーナス90万円から引かれるものの内訳</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目（前月の給与30万円）</th>
                <th className={th}>40歳未満</th>
                <th className={`${th} rounded-tr-lg`}>40〜64歳</th>
              </tr>
            </thead>
            <tbody>
              {[
                { l: "健康保険料（支援金・介護保険料を含む）", a: base.s.health, b: base40.s.health },
                { l: "厚生年金保険料", a: base.s.pension, b: base40.s.pension },
                { l: "雇用保険料", a: base.s.employment, b: base40.s.employment },
                { l: "所得税（復興特別所得税を含む）", a: base.tax, b: base40.tax },
                { l: "手取り", a: base.net, b: base40.net },
              ].map((x) => (
                <tr key={x.l} className={`border-b border-gray-100 ${x.l === "手取り" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.l}</td>
                  <td className={td}>{yen(x.a)}</td>
                  <td className={td}>{yen(x.b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10 text-sm text-text-secondary">
          健康保険は協会けんぽ東京支部の9.85%と子ども・子育て支援金0.23%、厚生年金は18.3%を会社と折半し、雇用保険は0.5%を負担します。40〜64歳は介護保険料率1.62%の半分が加わります。住民税は毎月の給与から差し引く仕組みのため、ボーナスからは通常引かれません。
          加入する健康保険組合によって実際の金額は変わります。
        </p>

        <h2>年2回90万円のボーナスがある場合の年収と手取り</h2>
        <p>夏と冬に90万円ずつ受け取る場合の年収を、月給別に試算しました。求人票の「月給＋賞与」から年収を見積もるときの目安になります。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">月給</th>
                <th className={th}>1回分の月数</th>
                <th className={th}>年収</th>
                <th className={th}>社会保険料</th>
                <th className={th}>所得税＋住民税</th>
                <th className={`${th} rounded-tr-lg`}>年間の手取り</th>
              </tr>
            </thead>
            <tbody>
              {years.map((x) => (
                <tr key={x.monthly} className="border-b border-gray-100">
                  <td className="p-3">{x.monthly / 10000}万円</td>
                  <td className={td}>{months2(x.monthly)}か月分</td>
                  <td className={td}>{(x.annual / 10000).toLocaleString("ja-JP")}万円</td>
                  <td className={td}>{yen(x.social)}</td>
                  <td className={td}>{yen(x.tax)}</td>
                  <td className={`${td} font-bold text-navy`}>{yen(x.net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※当サイト試算（40歳未満・扶養なし・他の控除なし）。所得税は年末調整後の年額、住民税は同じ年収が翌年も続いた場合の年額です。</p>
        <p className="mb-10">
          ボーナスは業績によって変わるため、月給30万円・賞与年180万円の求人（年収{years[1].annual / 10000}万円）は、賞与がない年には年収360万円になります。応募前に、賞与の過去の支給実績と、年俸や想定年収に賞与が含まれるかを確認することをおすすめします。年収別の手取りは<Link href="/knowledge/tedori-hayamihyo/" className={link}>年収別の手取り早見表</Link>で確認できます。
        </p>

        <h2>90万円のボーナスは平均と比べて多いか</h2>
        <p className="mb-10">
          厚生労働省「<a href={MK_URL} target="_blank" rel="noopener noreferrer" className={ext}>毎月勤労統計調査</a>」の2026年夏季賞与は、労働者一人平均448,765円（事業所規模5人以上）で、90万円は約2.0倍です。
          経団連が集計した大手企業の2026年夏季賞与の総平均は1,042,537円で、90万円は約86%の水準です。業種別では鉄鋼（895,403円）と情報通信（882,669円）の妥結額が90万円に近い額です（<a href={KD_URL} target="_blank" rel="noopener noreferrer" className={ext}>経団連 2026年夏季賞与・一時金 最終集計</a>）。
          業種別の一覧は<Link href="/knowledge/bonus-80man-tedori/" className={link}>ボーナス80万円の手取り</Link>のページに掲載しています。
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
          <li><Link href="/knowledge/bonus-80man-tedori/" className={link}>ボーナス80万円の手取り</Link></li>
          <li><Link href="/knowledge/bonus-100man-tedori/" className={link}>ボーナス100万円の手取り</Link></li>
          <li><Link href="/knowledge/gesshu-150man-tedori/" className={link}>月収150万円の手取り</Link></li>
          <li><Link href="/knowledge/bonus-sukunai/" className={link}>ボーナスが少ないかを統計で確認</Link></li>
        </ul>

        <h2>出典・計算に使用した資料</h2>
        <ul className="text-xs text-text-muted space-y-1 mb-4">
          {[
            { label: "国税庁 No.2523 賞与に対する源泉徴収", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2523.htm" },
            { label: "日本年金機構 従業員に賞与を支給したときの手続き（標準賞与額）", url: "https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html" },
            { label: "協会けんぽ 令和8年度 都道府県単位保険料率（東京都 9.85%）", url: "https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08" },
            { label: "協会けんぽ 令和8年度保険料率のお知らせ（介護保険料率・子ども・子育て支援金率）", url: "https://www.kyoukaikenpo.or.jp/g7/cat330/sb3130/r08/" },
            { label: "厚生労働省 令和8年度 雇用保険料率のご案内", url: "https://www.mhlw.go.jp/content/001692566.pdf" },
            { label: "e-Gov法令検索 地方税法 第321条の5（住民税の特別徴収）", url: "https://laws.e-gov.go.jp/law/325AC0000000226" },
          ].map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
