import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/mikeiken-eigyo-yametoke/" },
  title: "未経験で営業はやめとけ？営業の有効求人倍率2.17倍・年収約606万円と残業時間を統計で確認【厚生労働省】",
  description:
    "「未経験で営業はやめとけ」と言われる理由を、厚生労働省の一般職業紹介状況（令和8年10月分）と令和7年 賃金構造基本統計調査で確認しました。営業職の有効求人倍率は2.17倍で職業計1.20倍を上回り、営業5職種の年収は平均約606万円です。職種ごとの残業時間・年収の差、保険営業の男女差も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "未経験で営業はやめとけ？有効求人倍率2.17倍・年収約606万円を統計で確認",
    description: "一般職業紹介状況と賃金構造基本統計調査から、営業職の求人の多さ・年収・残業時間を職種別に比較しています。",
  },
};

const CHECKED = "2026年12月5日";
const link = "text-teal font-bold hover:underline";

// 厚生労働省「一般職業紹介状況（令和8年10月分）」参考統計表7-2 常用（除パート）・全国・原数値
const RATIO = [
  { k: "営業職業従事者", eff: 2.17, neu: 3.64 },
  { k: "販売従事者（営業・商品販売などの合計）", eff: 2.04, neu: 3.67 },
  { k: "職業計", eff: 1.2, neu: 2.21 },
  { k: "営業・販売事務従事者", eff: 0.88, neu: 1.44 },
  { k: "一般事務従事者", eff: 0.29, neu: 0.59 },
];
const OFFERS = 69328;
const SEEKERS = 31973;

// 厚生労働省「令和7年 賃金構造基本統計調査」職種 第1表（産業計・企業規模計・男女計）
// [年齢, 勤続年数, 所定内実労働時間, 超過実労働時間, 所定内給与額（千円）, 年間賞与（千円）, 労働者数（十人）]
type Job = { k: string; age: number; ten: number; reg: number; ot: number; m: number; b: number; w: number };
const JOBS: Job[] = [
  { k: "その他の営業職業従事者", age: 42.4, ten: 13.6, reg: 163, ot: 10, m: 399.0, b: 1493.8, w: 90741 },
  { k: "機械器具・通信・システム営業職業従事者（自動車を除く）", age: 42.2, ten: 13.7, reg: 162, ot: 13, m: 387.9, b: 1486.8, w: 23613 },
  { k: "金融営業職業従事者", age: 37.1, ten: 12.2, reg: 154, ot: 18, m: 374.9, b: 1641.8, w: 15361 },
  { k: "自動車営業職業従事者", age: 39.9, ten: 14.8, reg: 164, ot: 15, m: 347.1, b: 1268.3, w: 10953 },
  { k: "保険営業職業従事者", age: 46.8, ten: 10.8, reg: 145, ot: 1, m: 392.0, b: 680.3, w: 24761 },
];
const annual = (m: number, b: number) => (m * 12 + b) / 10;
const f1 = (v: number) => `約${(Math.round(v * 10) / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const W = JOBS.reduce((s, x) => s + x.w, 0);
const AVG_M = JOBS.reduce((s, x) => s + x.m * x.w, 0) / W;
const AVG_B = JOBS.reduce((s, x) => s + x.b * x.w, 0) / W;
// 同 第1表 男女計の全145区分を労働者数で加重平均（当サイト計算）。所定内給与額340.6千円は厚生労働省の概況の一般労働者の賃金と一致
const ALL = { m: 340.6, b: 1009.6, ot: 11.0 };
// 同 第1表 保険営業職業従事者 男（所定内給与額・労働者数）
const INS_MALE = { m: 632.8, w: 5285 };

const faq = [
  {
    q: "未経験でも営業職に転職できますか？",
    a: `厚生労働省「一般職業紹介状況（令和8年10月分）」では、営業職業従事者の有効求人倍率（常用・パートを除く）は${RATIO[0].eff}倍で、職業計の${RATIO[2].eff.toFixed(2)}倍を上回ります。求職者1人あたりの求人が多い職種です。ただし、この統計は経験の有無を区別していないため、未経験者向けの求人の割合は分かりません。`,
  },
  {
    q: "営業職の年収は高いですか？",
    a: `令和7年 賃金構造基本統計調査の営業5職種を労働者数で加重平均すると、年収（所定内給与額×12か月＋年間賞与）は${f1(annual(AVG_M, AVG_B))}です。同じ方法で計算した一般労働者全体の${f1(annual(ALL.m, ALL.b))}を上回ります（当サイト計算）。`,
  },
  {
    q: "営業職は残業が多いですか？",
    a: `同調査の月間の超過実労働時間は、金融営業18時間・自動車営業15時間・機械器具・通信・システム営業13時間で、一般労働者全体の約${ALL.ot}時間（当サイトの加重平均）より長くなっています。一方、保険営業は1時間です。`,
  },
  {
    q: "営業職と事務職では、どちらが転職しやすいですか？",
    a: `有効求人倍率で比べると、営業職業従事者${RATIO[0].eff}倍に対し、一般事務従事者は${RATIO[4].eff}倍、営業・販売事務従事者は${RATIO[3].eff}倍です（令和8年10月分・常用・パートを除く）。事務職は求職者に対して求人が少ない状況です。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省「一般職業紹介状況（令和8年10月分）について」", url: "https://www.mhlw.go.jp/stf/newpage_77601.html" },
  { label: "厚生労働省 一般職業紹介状況（令和8年10月分）参考統計表（参考統計表7-2 職業別 常用（除パート））", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査 一般労働者 職種 第1表「職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "未経験で営業はやめとけ？" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            未経験で営業はやめとけ？営業の有効求人倍率2.17倍・年収約606万円と残業時間を統計で確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${RATIO[0].eff}倍`, l: "営業職業従事者の有効求人倍率（令和8年10月）" },
              { v: `${RATIO[2].eff.toFixed(2)}倍`, l: "職業計の有効求人倍率（同）" },
              { v: f1(annual(AVG_M, AVG_B)), l: "営業5職種の年収（加重平均・当サイト計算）" },
              { v: "1〜18時間", l: "営業5職種の月間の超過実労働時間" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省の統計で見ると、営業職は<strong>有効求人倍率が{RATIO[0].eff}倍と職業計の{RATIO[2].eff.toFixed(2)}倍を上回り、年収も営業5職種の平均で{f1(annual(AVG_M, AVG_B))}と一般労働者全体（{f1(annual(ALL.m, ALL.b))}）より高い</strong>職種です。
            一方で、金融営業・自動車営業などは残業時間が全体より長く、職種によって年収・働き方の差が大きくなっています。「やめとけ」と一律に判断するより、どの営業職かで比べることをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">
            統計値は{CHECKED}に厚生労働省・e-Statの公表資料で確認し、年収・平均は当サイトで計算しています。年収＝所定内給与額×12か月＋年間賞与その他特別給与額で、残業代は含みません。当サイトでは出典のない体験談は掲載していません。
          </p>
        </div>

        <h2>営業職の有効求人倍率は2.17倍、事務職の約7倍</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職業</th>
                <th className="p-3 text-right">有効求人倍率</th>
                <th className="p-3 text-right rounded-tr-lg">新規求人倍率</th>
              </tr>
            </thead>
            <tbody>
              {RATIO.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.k === "営業職業従事者" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.eff.toFixed(2)}倍</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.neu.toFixed(2)}倍</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「一般職業紹介状況（令和8年10月分）」参考統計表7-2（全国・常用（除パート）・原数値）。季節調整値の有効求人倍率1.19倍（パートを含む）とは集計の範囲が異なります。
        </p>
        <p className="mb-10">
          令和8年10月のハローワークの営業職業従事者は、有効求人{OFFERS.toLocaleString("ja-JP")}人に対し有効求職者{SEEKERS.toLocaleString("ja-JP")}人で、求職者1人あたり約2.2件の求人があります。
          一般事務従事者の{RATIO[4].eff}倍と比べると約{Math.round(RATIO[0].eff / RATIO[4].eff)}倍で、事務職より採用の門戸が広い職種といえます。
          ただし、この統計はハローワーク経由の求人・求職のみで、経験の有無も区別していません。未経験者を採用する求人の割合は、求人票の応募条件で確認する必要があります。
        </p>

        <h2>営業職の年収と残業時間は職種で大きく違う</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-right">年収</th>
                <th className="p-3 text-right">月給（所定内）</th>
                <th className="p-3 text-right">残業（月）</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">労働者数</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{f1(annual(x.m, x.b))}</td>
                  <td className="p-3 text-right whitespace-nowrap">{(x.m / 10).toFixed(1)}万円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.ot}時間</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{(x.w * 10).toLocaleString("ja-JP")}人</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">営業5職種の加重平均</td>
                <td className="p-3 text-right whitespace-nowrap">{f1(annual(AVG_M, AVG_B))}</td>
                <td className="p-3 text-right whitespace-nowrap">{(AVG_M / 10).toFixed(1)}万円</td>
                <td className="p-3 text-right">—</td>
                <td className="p-3 text-right">—</td>
                <td className="p-3 text-right whitespace-nowrap">{(W * 10).toLocaleString("ja-JP")}人</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">（参考）一般労働者全体</td>
                <td className="p-3 text-right whitespace-nowrap">{f1(annual(ALL.m, ALL.b))}</td>
                <td className="p-3 text-right whitespace-nowrap">{(ALL.m / 10).toFixed(1)}万円</td>
                <td className="p-3 text-right whitespace-nowrap">約{ALL.ot}時間</td>
                <td className="p-3 text-right whitespace-nowrap">44.4歳</td>
                <td className="p-3 text-right">—</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和7年 賃金構造基本統計調査 職種 第1表（産業計・企業規模10人以上・男女計）。労働者数は十人単位の公表値を10倍した推計値です。一般労働者全体の年収・残業時間は同表の全145区分を労働者数で加重平均した当サイトの計算値で、所定内給与額34.06万円・平均年齢44.4歳は厚生労働省の概況の公表値と一致します。
          残業代を含む「きまって支給する現金給与額」で計算した場合は、年収がこの表より高くなります。
        </p>
        <p className="mb-10">
          営業5職種の年収はいずれも一般労働者全体を上回りますが、職種によって約538万〜628万円の差があります。
          金融営業は平均年齢37.1歳と若く賞与が大きい一方、月の残業が18時間と最も長く、自動車営業も15時間です。
          保険営業は残業が月1時間と短い一方、男性の所定内給与額は月{(INS_MALE.m / 10).toFixed(1)}万円で、男女計の{(JOBS[4].m / 10).toFixed(1)}万円と大きく異なります（男性は推計{(INS_MALE.w * 10).toLocaleString("ja-JP")}人・全体の約{Math.round((INS_MALE.w / JOBS[4].w) * 100)}%）。
          同じ「営業」でも、扱う商品や雇用形態で収入の構造が大きく異なるため、求人ごとに固定給と歩合の割合を確認することが重要です。
        </p>

        <h2>「やめとけ」と言われる理由を統計で見ると</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "残業が長い職種がある", d: "金融営業（月18時間）・自動車営業（15時間）・機械器具・通信・システム営業（13時間）は、一般労働者全体の約11時間より残業が長い職種です。応募前に求人票の固定残業代の有無と時間数を確認することをおすすめします。" },
            { t: "収入が職種・個人で大きく変わる", d: "保険営業のように男女・個人で所定内給与額が大きく異なる職種があります。統計の平均は歩合を含む給与の平均で、全員がその水準になるわけではありません。" },
            { t: "求人が多い＝入りやすいが、条件の幅も広い", d: "営業職の有効求人倍率は事務職の約7倍で、未経験でも応募先を見つけやすい職種です。一方で求人の条件の幅が広いため、年収・残業・評価制度を複数の求人で比べることが重要です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          営業職の求人を扱う転職エージェントは<Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link>、
          未経験者向けの転職エージェントは<Link href="/type/inexperienced/" className={link}>未経験向け転職エージェントおすすめ</Link>にまとめています。
          訪問販売の営業で守るべき法令は<Link href="/knowledge/houmon-eigyo-kotsu/" className={link}>訪問営業のコツ</Link>で解説しています。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((x) => (
            <div key={x.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {x.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/keiri-kara-eigyo-tenshoku/" className={link}>経理から営業への転職</Link></li>
          <li><Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link></li>
          <li><Link href="/type/inexperienced/" className={link}>未経験向け転職エージェントおすすめ</Link></li>
          <li><Link href="/knowledge/houmon-eigyo-kotsu/" className={link}>訪問営業のコツ</Link></li>
          <li><Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link></li>
          <li><Link href="/knowledge/career-consultant-yakunitatanai/" className={link}>キャリアコンサルタントは役に立たない？（公的統計で確認）</Link></li>
          <li><Link href="/knowledge/nenshu-3000man-shokugyo/" className={link}>年収3000万円の職業</Link></li>
          <li><Link href="/knowledge/tedori-650man/" className={link}>年収650万円の手取り</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
