import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { calcTakeHome, man } from "@/data/take-home";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES, shokushuAnnual } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/20dai-nenshu-700man/" },
  title: "20代で年収700万円の人は正社員の約1.2%｜25〜29歳は1.8%・大企業でも3.4%【就業構造基本調査・賃金構造基本統計調査から算出】",
  description:
    "20代で年収700万円以上の人の割合を総務省「令和4年 就業構造基本調査」から算出しました。20代の正社員のうち年収700万円以上は約1.2%（約82人に1人）、25〜29歳は1.8%、従業者1,000人以上の企業でも3.4%です。平均が700万円を超える職種と手取りも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "20代で年収700万円の人は正社員の約1.2%【公的統計から算出】",
    description: "総務省・国税庁・厚生労働省の統計から、20代で年収700万円の人の割合と、届きやすい職種・企業規模を算出しています。",
  },
};

const CHECKED = "2026年12月1日";
const SHUGYO_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077306";

// 総務省「令和4年 就業構造基本調査」第45表（雇用者・正規の職員・従業員・男女計）所得（主な仕事からの年間収入）階級別の人数
const INC_LABELS = ["300〜399万円", "400〜499万円", "500〜599万円", "600〜699万円", "700〜799万円", "800〜899万円", "900〜999万円", "1,000万円以上"];
const DIST = {
  a2024: { total: 2504200, v: [698800, 183400, 42000, 5800, 4700, 300, 0, 700] },
  a2529: { total: 4269800, v: [1398900, 952000, 349800, 120600, 40300, 16800, 6600, 12800] },
};
const over700 = (d: { total: number; v: number[] }) => d.v.slice(4).reduce((s, x) => s + x, 0);
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const O2024 = over700(DIST.a2024);
const O2529 = over700(DIST.a2529);
const T20S = DIST.a2024.total + DIST.a2529.total;
const O20S = O2024 + O2529;

// 同 第45表 25〜29歳・正規の職員・従業員 従業者規模別 [年収700万円以上, 総数]
const SIZE = [
  { k: "1〜99人", v: [7300, 975600] },
  { k: "100〜999人", v: [11400, 1014300] },
  { k: "1,000人以上", v: [37100, 1102600] },
  { k: "官公庁など", v: [9200, 485300] },
];
// 同 男女別 25〜29歳・正規の職員・従業員 [年収700万円以上, 総数]
const SEX = [
  { k: "男性", v: [66000, 2386900] },
  { k: "女性", v: [10500, 1882900] },
];

// 国税庁「令和7年分 民間給与実態統計調査」年齢階層別の平均給与（万円）
const NTA = { a2024: 280, a2529: 425 };

const job2529 = SHOKUSHU.filter((x) => x.a2529)
  .map((x) => ({ k: x.k, a: shokushuAnnual(x.a2529![0], x.a2529![1]), w: x.a2529![2] }))
  .sort((p, q) => q.a - p.a);
const over700jobs = job2529.filter((x) => x.a >= 700);
const top8 = job2529.slice(0, 8);

const th = calcTakeHome(7000000);
const f1 = (v: number) => `約${v.toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const nin = (v: number) => `約${(v / 10000).toLocaleString("ja-JP", { maximumFractionDigits: 1 })}万人`;

const faq = [
  {
    q: "20代で年収700万円の人はどのくらいいますか？",
    a: `総務省「令和4年 就業構造基本調査」で、20〜29歳の正規の職員・従業員${nin(T20S)}のうち、主な仕事からの年間収入が700万円以上の人は${nin(O20S)}で、${pct(O20S, T20S)}（約${Math.round(T20S / O20S)}人に1人）です（当サイト計算）。25〜29歳に限ると${pct(O2529, DIST.a2529.total)}、20〜24歳は${pct(O2024, DIST.a2024.total)}です。`,
  },
  {
    q: "20代で年収700万円は平均と比べてどのくらい高いですか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」では、25〜29歳の平均給与は${NTA.a2529}万円、20〜24歳は${NTA.a2024}万円です。年収700万円は25〜29歳の平均を${700 - NTA.a2529}万円、20〜24歳の平均を${700 - NTA.a2024}万円上回ります。`,
  },
  {
    q: "大企業に入れば20代で年収700万円に届きますか？",
    a: `同じ調査で、従業者1,000人以上の企業で働く25〜29歳の正規の職員・従業員のうち、年収700万円以上の人は${pct(37100, 1102600)}です。他の規模より高いものの、大企業でも30人に1人程度にとどまります。`,
  },
  {
    q: "25〜29歳の平均年収が700万円を超える職種はありますか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種（小分類）別の値から当サイトで算出すると、25〜29歳の平均年収が700万円以上の職種は144職種中${over700jobs.length}職種（${over700jobs.map((x) => x.k).join("・")}）です。残業代を含まない計算のため、残業の多い職種では実際の年収はこれより高くなります。`,
  },
  {
    q: "年収700万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、年収700万円の手取りは年${man(th.net)}、月${man(th.netMonthly)}です（令和8年分の税制・保険料率による当サイト試算）。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const sources = [
  { label: "総務省「令和4年 就業構造基本調査」全国結果 第45表（男女、年齢、従業上の地位・雇用形態、所得、従業者規模別人口）", url: SHUGYO_URL },
  { label: "国税庁「令和7年分 民間給与実態統計調査」第14図 年齢階層別の平均給与", url: "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" },
  ...SHOKUSHU_SOURCES,
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "20代で年収700万円の割合" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            20代で年収700万円の人は正社員の約1.2%｜25〜29歳は1.8%・大企業でも3.4%【公的統計から算出】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: pct(O20S, T20S), l: "20代の正社員のうち年収700万円以上（当サイト計算）" },
              { v: pct(O2529, DIST.a2529.total), l: "25〜29歳の正社員のうち年収700万円以上" },
              { v: pct(37100, 1102600), l: "従業者1,000人以上の企業の25〜29歳" },
              { v: `${NTA.a2529}万円`, l: "25〜29歳の平均給与（国税庁）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            総務省「令和4年 就業構造基本調査」で、20代の正規の職員・従業員のうち年収（主な仕事からの年間収入）が700万円以上の人は<strong>{pct(O20S, T20S)}（約{Math.round(T20S / O20S)}人に1人）</strong>です。
            25〜29歳でも{pct(O2529, DIST.a2529.total)}、従業者1,000人以上の企業に勤める25〜29歳でも{pct(37100, 1102600)}にとどまります。
            国税庁の統計では25〜29歳の平均給与は{NTA.a2529}万円で、年収700万円はその約1.6倍の水準です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            出典：総務省・国税庁・厚生労働省の公表統計（{CHECKED}に当サイトで確認）。就業構造基本調査は2022年10月時点の調査で、過去1年間の主な仕事からの年間収入（税込み）を階級で尋ねたものです。割合は当サイトが人数から計算した値です。
          </p>
        </div>

        <h2>20代の正社員の年収の分布（年収300万円以上）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年収（主な仕事からの年間収入）</th>
                <th className="p-3 text-right">20〜24歳</th>
                <th className="p-3 text-right rounded-tr-lg">25〜29歳</th>
              </tr>
            </thead>
            <tbody>
              {INC_LABELS.map((k, i) => (
                <tr key={k} className={`border-b border-gray-100 ${i >= 4 ? "bg-teal/5" : ""}`}>
                  <td className="p-3">{k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{DIST.a2024.v[i].toLocaleString("ja-JP")}人（{pct(DIST.a2024.v[i], DIST.a2024.total)}）</td>
                  <td className="p-3 text-right whitespace-nowrap">{DIST.a2529.v[i].toLocaleString("ja-JP")}人（{pct(DIST.a2529.v[i], DIST.a2529.total)}）</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 font-bold text-navy">
                <td className="p-3">700万円以上の合計</td>
                <td className="p-3 text-right">{O2024.toLocaleString("ja-JP")}人（{pct(O2024, DIST.a2024.total)}）</td>
                <td className="p-3 text-right">{O2529.toLocaleString("ja-JP")}人（{pct(O2529, DIST.a2529.total)}）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">正規の職員・従業員の総数</td>
                <td className="p-3 text-right">{DIST.a2024.total.toLocaleString("ja-JP")}人</td>
                <td className="p-3 text-right">{DIST.a2529.total.toLocaleString("ja-JP")}人</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※総務省「令和4年 就業構造基本調査」第45表（雇用者のうち正規の職員・従業員・男女計）。人数は推計値です。1,000万円以上は「1,000〜1,249万円」「1,250〜1,499万円」「1,500万円以上」の合計です。割合は当サイト計算です。
        </p>
        <p className="mb-10">
          25〜29歳の正社員で最も多いのは300〜399万円の層で（{pct(1398900, 4269800)}）、500万円以上は{pct(349800 + 120600 + O2529, 4269800)}、600万円以上は{pct(120600 + O2529, 4269800)}です。
          700万円以上の{O2529.toLocaleString("ja-JP")}人のうち、約半数の{(40300).toLocaleString("ja-JP")}人は700〜799万円の層です。20〜24歳で700万円以上の人は{pct(O2024, DIST.a2024.total)}で、ほとんどいません。
        </p>

        <h2>企業規模別・男女別の割合（25〜29歳の正社員）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分（25〜29歳・正規の職員・従業員）</th>
                <th className="p-3 text-right">年収700万円以上</th>
                <th className="p-3 text-right">総数</th>
                <th className="p-3 text-right rounded-tr-lg">割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {[...SIZE.map((x) => ({ ...x, k: `従業者 ${x.k}` })), ...SEX].map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v[0].toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right">{x.v[1].toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right font-bold">{pct(x.v[0], x.v[1])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同第45表。「1〜99人」「100〜999人」は表の従業者規模の区分を当サイトで合計しています。「官公庁など」は公務員などです。</p>
        <p className="mb-10">
          25〜29歳で年収700万円以上の正社員{O2529.toLocaleString("ja-JP")}人のうち、{(37100).toLocaleString("ja-JP")}人（{pct(37100, O2529)}）が従業者1,000人以上の企業に勤めています。従業者1〜99人の企業では{pct(7300, 975600)}で、企業規模による差が大きい結果です。
          男女別では、男性の{pct(66000, 2386900)}に対し、女性は{pct(10500, 1882900)}です。
        </p>

        <h2>25〜29歳の平均年収が高い職種</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">職種（25〜29歳）</th>
                <th className="p-3 text-right">労働者数（推計）</th>
                <th className="p-3 text-right rounded-tr-lg">年収（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {top8.map((x, i) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.a >= 700 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{(x.w * 10).toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{f1(x.a)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和7年 賃金構造基本統計調査（職種）第5表（一般労働者・産業計・企業規模計・男女計）の25〜29歳から「所定内給与額×12＋年間賞与その他特別給与額」で当サイト計算（{SHOKUSHU_CHECKED}確認）。残業代を含みません。労働者数は十人単位の推計値を人に換算したもので、推計が数十人の職種は値の振れが大きい点にご注意ください。
        </p>
        <p className="mb-10">
          25〜29歳の平均年収が700万円以上の職種は144職種中{over700jobs.length}職種（{over700jobs.map((x) => x.k).join("・")}）だけです。2位以下の管理的職業従事者、その他の経営・金融・保険専門職業従事者、システムコンサルタント・設計者などは600万円前後で、平均値では700万円に届きません。
          20代で年収700万円に届く人は、こうした職種の中でも平均より高い賃金を受け取っている人や、残業代・成果給が大きい人と考えられます。職種別の全体は<Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の年収ランキング</Link>にまとめています。
        </p>

        <h2>年収700万円の手取り</h2>
        <p className="mb-10">
          東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、年収700万円の手取りは年{man(th.net)}、月{man(th.netMonthly)}です（令和8年分の税制・保険料率による当サイト試算）。
          内訳は<Link href="/knowledge/tedori-700man/" className="text-teal font-bold hover:underline">年収700万円の手取り</Link>、年収700万円の人が多い職業は<Link href="/knowledge/nenshu-700man-shokugyo/" className="text-teal font-bold hover:underline">年収700万円の職業</Link>で解説しています。
          20代で年収を上げる転職を検討する場合は、<Link href="/age/20s/" className="text-teal font-bold hover:underline">20代におすすめの転職エージェント</Link>と<Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向けの転職エージェント</Link>もご覧ください。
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
          <li><Link href="/knowledge/20dai-nenshu-500man/" className="text-teal font-bold hover:underline">20代で年収500万円の水準</Link></li>
          <li><Link href="/knowledge/20dai-nenshu-300man/" className="text-teal font-bold hover:underline">20代で年収300万円の割合</Link></li>
          <li><Link href="/knowledge/salary-25sai/" className="text-teal font-bold hover:underline">25歳の平均年収</Link></li>
          <li><Link href="/knowledge/salary-30sai/" className="text-teal font-bold hover:underline">30歳の平均年収</Link></li>
          <li><Link href="/knowledge/tedori-700man/" className="text-teal font-bold hover:underline">年収700万円の手取り</Link></li>
          <li><Link href="/knowledge/nenshu-700man-shokugyo/" className="text-teal font-bold hover:underline">年収700万円の職業</Link></li>
          <li><Link href="/knowledge/aichi-heikin-nenshu/" className="text-teal font-bold hover:underline">愛知県の平均年収</Link></li>
          <li><Link href="/review/pasona-career/" className="text-teal font-bold hover:underline">パソナキャリアの評判（年収600〜1,200万円の求人が中心）</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています（賃金構造基本統計調査の職種別の値は{SHOKUSHU_CHECKED}確認）。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
