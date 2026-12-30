import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { SHOKUSHU, SHOKUSHU_CHECKED, shokushuAnnual } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/boki1-tenshoku/" },
  title: "簿記1級は転職に有利？合格率10.5〜21.2%・税理士試験の受験資格・経理職の年収を公式データで確認【2026年】",
  description:
    "日商簿記1級が転職で評価される理由を公式データで確認しました。直近5回の合格率は10.5〜21.2%で、合格すると税理士試験の受験資格が得られます。会計事務の平均年収の目安と2級との違いも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "簿記1級は転職に有利？合格率・税理士試験の受験資格・経理職の年収を確認",
    description: "日本商工会議所・国税庁・厚生労働省の公表データで、簿記1級の難易度と経理職の年収を確認しています。",
  },
};

const CHECKED = "2026年11月30日";
const link = "text-teal font-bold hover:underline";
const KENTEI = "https://www.kentei.ne.jp/bookkeeping/candidate-data";

// 日本商工会議所 受験者データ 1級（統一試験）[回, 試験日, 申込者数, 実受験者数, 合格者数, 合格率]
const G1 = [
  { n: "第173回", d: "2026年6月14日", app: 11959, sat: 9806, pass: 2076, rate: 21.2 },
  { n: "第171回", d: "2025年11月16日", app: 13088, sat: 10524, pass: 1604, rate: 15.2 },
  { n: "第170回", d: "2025年6月8日", app: 11827, sat: 9610, pass: 1343, rate: 14.0 },
  { n: "第168回", d: "2024年11月17日", app: 12939, sat: 10420, pass: 1572, rate: 15.1 },
  { n: "第167回", d: "2024年6月9日", app: 11798, sat: 9457, pass: 992, rate: 10.5 },
];
const passSum = G1.reduce((s, x) => s + x.pass, 0);
const satSum = G1.reduce((s, x) => s + x.sat, 0);
const avgRate = ((passSum / satSum) * 100).toFixed(1);

const kaikei = SHOKUSHU.find((x) => x.k === "会計事務従事者")!;
const kAll = shokushuAnnual(kaikei.t[0], kaikei.t[1]);
const k2529 = shokushuAnnual(kaikei.a2529![0], kaikei.a2529![1]);
const k4549 = shokushuAnnual(kaikei.a4549![0], kaikei.a4549![1]);
const SHOKUSHU_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";

const faq = [
  {
    q: "簿記1級は転職に有利ですか？",
    a: `日商簿記1級は直近5回の合格率が10.5〜21.2%（5回合計で${avgRate}%・当サイト計算）の試験で、日本商工会議所は「経営管理や経営分析を行うために求められるレベル」と位置づけています。合格すると税理士試験の受験資格が得られるため、経理・財務や会計事務所の求人で専門知識を示す材料になります。ただし、実務経験を重視する求人も多く、資格だけで採用が決まるわけではありません。`,
  },
  {
    q: "簿記1級に合格すると税理士試験を受けられますか？",
    a: "国税庁の案内では、税法に属する科目の受験資格の一つに「日商簿記検定1級合格者」が挙げられています。なお、令和5年度（第73回）の税理士試験から、会計学に属する科目（簿記論・財務諸表論）は受験資格の制限がなくなり、誰でも受験できます。",
  },
  {
    q: "簿記1級と2級の合格率はどれくらい違いますか？",
    a: "日本商工会議所の受験者データでは、2026年6月の統一試験の合格率は1級21.2%、2級15.1%です。2級はネット試験も行われており、2026年4〜9月の合格率は30.7%です。1級は年2回（6月・11月）の統一試験だけで、ネット試験はありません。",
  },
  {
    q: "経理職の年収はどれくらいですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の会計事務従事者（男女計・平均${kaikei.age}歳）の所定内給与額は${kaikei.t[0]}千円、年間賞与などは${kaikei.t[1]}千円で、年収に換算すると約${kAll}万円です（当サイト計算）。25〜29歳は約${k2529}万円、45〜49歳は約${k4549}万円です。簿記1級の有無別の値は公表されていません。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "日本商工会議所 商工会議所の検定試験「受験者データ」", url: KENTEI },
  { label: "日本商工会議所「簿記1級 試験科目・注意事項」", url: "https://www.kentei.ne.jp/bookkeeping/class1/exam" },
  { label: "日本商工会議所「簿記1級」", url: "https://www.kentei.ne.jp/bookkeeping/class1" },
  { label: "国税庁「税理士試験 受験資格の概要」", url: "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/shikaku/shikaku.htm" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表・第5表", url: SHOKUSHU_URL },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "簿記1級は転職に有利か" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            簿記1級は転職に有利？合格率・税理士試験の受験資格・経理職の年収を公式データで確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "21.2%", l: "1級の合格率（第173回・2026年6月）" },
              { v: `${avgRate}%`, l: "直近5回の合計の合格率（当サイト計算）" },
              { v: "受験資格", l: "合格で税理士試験（税法科目）の受験資格" },
              { v: `約${kAll}万円`, l: "会計事務従事者の年収の目安（当サイト計算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            日商簿記1級は、<strong>直近5回の合格率が10.5〜21.2%の難関資格で、合格すると税理士試験の受験資格が得られます</strong>。
            経理・財務や会計事務所への転職では、会計基準や原価計算の専門知識を示す材料になります。
            一方で、経理職の求人は実務経験を条件にするものも多いため、1級の取得とあわせて、決算や月次業務などの経験を職務経歴書で示せるかが重要です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に日本商工会議所・国税庁・厚生労働省の公表資料で確認しています。第174回（2026年11月15日）の結果は確認時点で未公表です。
          </p>
        </div>

        <h2>簿記1級の合格率（直近5回）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">回（試験日）</th>
                <th className="p-3 text-right">申込者数</th>
                <th className="p-3 text-right">実受験者数</th>
                <th className="p-3 text-right">合格者数</th>
                <th className="p-3 text-right rounded-tr-lg">合格率</th>
              </tr>
            </thead>
            <tbody>
              {G1.map((x) => (
                <tr key={x.n} className="border-b border-gray-100">
                  <td className="p-3">{x.n}（{x.d}）</td>
                  <td className="p-3 text-right">{x.app.toLocaleString()}人</td>
                  <td className="p-3 text-right">{x.sat.toLocaleString()}人</td>
                  <td className="p-3 text-right">{x.pass.toLocaleString()}人</td>
                  <td className="p-3 text-right font-bold text-navy">{x.rate.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={KENTEI} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本商工会議所「受験者データ」</a>（1級・統一試験）。{CHECKED}確認。
        </p>
        <p className="mb-10">
          5回の合計では、実受験者{satSum.toLocaleString()}人のうち{passSum.toLocaleString()}人が合格しており、合格率は{avgRate}%です（当サイト計算）。
          試験は商業簿記・会計学（90分）と工業簿記・原価計算（90分）の2部構成で、前半のみ・後半のみの受験はできません。
          合格基準は得点70%以上で、1科目ごとの得点が40%以上であることが条件です。
        </p>

        <h2>2級との違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">1級</th>
                <th className="p-3 text-left rounded-tr-lg">2級</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3">試験の形式</td>
                <td className="p-3">統一試験のみ（6月・11月）</td>
                <td className="p-3">統一試験とネット試験</td>
              </tr>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3">合格率</td>
                <td className="p-3">21.2%（2026年6月）</td>
                <td className="p-3">統一試験15.1%（2026年6月）・ネット試験30.7%（2026年4〜9月）</td>
              </tr>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3">税理士試験の受験資格</td>
                <td className="p-3">得られる（税法に属する科目）</td>
                <td className="p-3">資格による受験資格の対象外</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※出典：日本商工会議所「受験者データ」、国税庁「税理士試験 受験資格の概要」。{CHECKED}確認。
        </p>

        <h2>経理職（会計事務従事者）の年収の目安</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">所定内給与額</th>
                <th className="p-3 text-right">年間賞与など</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {[
                { k: "25〜29歳", v: kaikei.a2529!, a: k2529 },
                { k: "45〜49歳", v: kaikei.a4549!, a: k4549 },
                { k: `全年齢（平均${kaikei.age}歳）`, v: kaikei.t, a: kAll },
              ].map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v[0].toFixed(1)}千円</td>
                  <td className="p-3 text-right">{x.v[1].toFixed(1)}千円</td>
                  <td className="p-3 text-right font-bold text-navy">約{x.a}万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={SHOKUSHU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和7年 賃金構造基本統計調査（職種）</a>（会計事務従事者・一般労働者・企業規模10人以上・男女計）。年収の目安は所定内給与額×12＋年間賞与その他特別給与額で当サイトが計算しています。{SHOKUSHU_CHECKED}取得。
        </p>
        <p className="mb-10">
          賃金構造基本統計調査は資格の有無別の賃金を公表していないため、簿記1級の取得でどれだけ年収が上がるかは統計からは確認できません。
          求人ごとの想定年収と応募条件を比べて判断してください。経理・会計分野に特化したエージェントは<Link href="/review/keiri-jobs/" className={link}>経理Jobsの特徴</Link>・<Link href="/review/hupro/" className={link}>ヒュープロの特徴</Link>、
          公認会計士を目指す場合は<Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link>で解説しています。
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
          <li><Link href="/knowledge/keiri-keiken-asai-tenshoku/" className={link}>経理の経験が浅い人の転職</Link></li>
          <li><Link href="/knowledge/tenshoku-tekisei-kensa/" className={link}>転職の適性検査の種類と対策</Link></li>
          <li><Link href="/knowledge/keiri-nenshu-1000man/" className={link}>経理で年収1000万円は可能か</Link></li>
          <li><Link href="/knowledge/zeirishi-tenshoku-nansai/" className={link}>税理士の転職は何歳までか</Link></li>
          <li><Link href="/knowledge/gesshu-37man-tedori/" className={link}>月収37万円の手取り</Link></li>
          <li><Link href="/knowledge/tenshoku-nanenme/" className={link}>転職は何年目が多いか</Link></li>
          <li><Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link></li>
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
