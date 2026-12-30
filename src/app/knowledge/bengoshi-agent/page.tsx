import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/bengoshi-agent/" },
  title: "弁護士の転職エージェント5社を公式サイトで比較｜弁護士求人の公開件数・インハウス・許可番号【2026年12月】企業内弁護士は3,756人",
  description:
    "弁護士の転職エージェント5社（NO-LIMIT・弁護士転職.jp・MS Agent・リーガルジョブボード・アガルートキャリア）を、各公式サイトの弁護士求人の公開件数と厚生労働省の許可番号で比較しました。企業内弁護士数・司法試験合格者数・法務従事者の年収の目安も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "弁護士の転職エージェント5社を公式サイトで比較【2026年12月】",
    description: "弁護士求人の公開件数・対象・許可番号を各公式サイトと厚生労働省のサイトで確認しています。",
  },
};

const CHECKED = "2026年12月4日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";

// 各社公式サイトの弁護士求人の検索結果表示（2026年12月4日確認）・許可番号は厚生労働省 人材サービス総合サイトで照合
const AGENTS = [
  {
    name: "リーガルジョブボード",
    company: "株式会社WILLCO",
    license: "13-ユ-305692",
    jobs: 1058,
    note: "弁護士の求人検索結果。うちインハウス（企業内）595件",
    target: "弁護士・司法修習生・インハウスローヤー",
    url: "https://legal-job-board.com/lawyer/job_offers",
  },
  {
    name: "弁護士転職.jp",
    company: "株式会社C&Rリーガル・エージェンシー社（クリーク・アンド・リバー社の連結子会社）",
    license: "13-ユ-302682",
    jobs: 1010,
    note: "求人検索結果（法律事務所・企業の合計）",
    target: "弁護士（学生・法科大学院生・司法修習生向けは別サービス）",
    url: "https://www.bengoshitenshoku.jp/houmu/search",
  },
  {
    name: "アガルートキャリア",
    company: "株式会社ファンオブライフ",
    license: "13-ユ-307322",
    jobs: 468,
    note: "弁護士の求人一覧の表示件数。絞り込み条件に「企業内弁護士」「司法修習生可」あり",
    target: "弁護士・企業内弁護士・司法修習生",
    url: "https://agaroot-career.jp/jp_lawyer",
  },
  {
    name: "NO-LIMIT（ノーリミット）",
    company: "株式会社アシロ",
    license: "13-ユ-313782",
    jobs: 441,
    note: "検索結果の表示（非公開求人600件以上と併記）。うちインハウス26件・司法修習生2件",
    target: "弁護士・法務人材（法律事務所・インハウス・修習生）",
    url: "https://no-limit.careers/lawyer/",
  },
  {
    name: "MS Agent",
    company: "株式会社MS-Japan",
    license: "13-ユ-307066",
    jobs: 346,
    note: "弁護士の求人検索結果（＋非公開求人）。うち東京都258件",
    target: "弁護士（管理部門・士業の求人を扱う）",
    url: "https://www.jmsc.co.jp/entry/bengoshi/",
  },
];

// 日本組織内弁護士協会（JILA）「企業内弁護士数の推移（2001年〜2026年）」各年6月
const INHOUSE = [
  { y: "2022年", v: 2965 },
  { y: "2023年", v: 3184 },
  { y: "2024年", v: 3391 },
  { y: "2025年", v: 3596 },
  { y: "2026年", v: 3756 },
];
// JILA「企業内弁護士を多く抱える企業上位20社」2026年6月（上位10位まで）
const TOP = [
  { r: 1, k: "LINEヤフー", v: 73 },
  { r: 2, k: "三井物産", v: 42 },
  { r: 3, k: "丸紅", v: 35 },
  { r: 4, k: "アマゾンジャパン", v: 33 },
  { r: 5, k: "三井住友信託銀行", v: 31 },
  { r: 6, k: "野村證券", v: 30 },
  { r: 7, k: "三菱UFJ信託銀行", v: 28 },
  { r: 8, k: "アクセンチュア", v: 27 },
  { r: 8, k: "三井住友銀行", v: 27 },
  { r: 8, k: "三菱商事", v: 27 },
];
// 令和7年 賃金構造基本統計調査 職種 第1表「法務従事者」（千円）
const WAGE = [
  { k: "男女計（企業規模10人以上）", m: 614.5, b: 2265.5 },
  { k: "男性", m: 632.2, b: 2336.3 },
  { k: "女性", m: 563.5, b: 2061.3 },
  { k: "企業規模1,000人以上（男女計）", m: 446.2, b: 2183.7 },
];
const annual = (m: number, b: number) => `約${((m * 12 + b) / 10).toFixed(1)}万円`;

const faq = [
  {
    q: "弁護士の転職エージェントはどこを使えばよいですか？",
    a: `当サイトが${CHECKED}に各公式サイトで確認した弁護士求人の公開件数は、リーガルジョブボード1,058件、弁護士転職.jp 1,010件、アガルートキャリア468件、NO-LIMIT 441件、MS Agent 346件でした。インハウス（企業内弁護士）の求人を多く見たい場合は、インハウスの区分で595件を表示したリーガルジョブボードが比較の起点になります。求人は重複して掲載されることがあるため、2〜3社を併用して比べる方法が一般的です。`,
  },
  {
    q: "弁護士が転職エージェントを使うと費用はかかりますか？",
    a: "かかりません。職業安定法第32条の3第2項により、有料職業紹介事業者は原則として求職者から手数料を徴収できません。弁護士転職.jpの運営会社も、同法にもとづき求職者から手数料を受け取らない旨を公式サイトに記載しています。5社とも厚生労働大臣の有料職業紹介事業の許可を受けています。",
  },
  {
    q: "企業内弁護士（インハウスローヤー）は増えていますか？",
    a: "日本組織内弁護士協会の調べでは、企業内弁護士は2026年6月時点で3,756人と、前年の3,596人から160人増えました。登録弁護士48,106人に占める割合は7.8%です。採用企業数は1,552社で、最も多いのはLINEヤフーの73人です。",
  },
  {
    q: "法務の仕事をする人の年収はどのくらいですか？",
    a: `令和7年 賃金構造基本統計調査で、職種「法務従事者」（企業規模10人以上・男女計）の所定内給与額は月614.5千円、年間賞与などは2,265.5千円で、年収の目安は${annual(614.5, 2265.5)}です（当サイト計算）。雇用されている人の統計で、事務所を経営する弁護士は含まれません。弁護士だけの数値ではなく、調査の対象者数も少ないため目安として見てください。`,
  },
  {
    q: "司法試験の合格者は毎年何人ですか？",
    a: "法務省の発表では、令和8年司法試験の合格者は1,595人（受験者3,871人）でした。令和7年は1,581人です。日本弁護士連合会の弁護士白書2025年版では、弁護士の正会員数は2025年3月31日現在で46,243人です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "リーガルジョブボード 弁護士の求人検索・会社概要", url: "https://legal-job-board.com/lawyer/job_offers" },
  { label: "弁護士転職.jp 求人検索", url: "https://www.bengoshitenshoku.jp/houmu/search" },
  { label: "株式会社C&Rリーガル・エージェンシー社 会社概要（許可番号）", url: "https://legal-agent.jp/about" },
  { label: "アガルートキャリア 弁護士の求人一覧", url: "https://agaroot-career.jp/jp_lawyer" },
  { label: "NO-LIMIT 弁護士の求人・転職情報", url: "https://no-limit.careers/lawyer/" },
  { label: "NO-LIMIT 運営会社（株式会社アシロ・許可番号）", url: "https://no-limit.careers/company/" },
  { label: "MS Agent 弁護士の求人・転職情報", url: "https://www.jmsc.co.jp/entry/bengoshi/" },
  { label: "株式会社MS-Japan 会社概要（許可番号）", url: "https://company.jmsc.co.jp/about/outline/" },
  { label: "厚生労働省 人材サービス総合サイト（各社の許可番号を照合）", url: "https://jinzai.hellowork.mhlw.go.jp/" },
  { label: "日本組織内弁護士協会 企業内弁護士数の推移（2001年〜2026年）", url: "https://jila.jp/wp/wp-content/themes/jila/pdf/transition2026.pdf" },
  { label: "日本組織内弁護士協会 企業内弁護士を多く抱える企業上位20社（2001年〜2026年）", url: "https://jila.jp/wp/wp-content/themes/jila/pdf/company2026.pdf" },
  { label: "日本弁護士連合会 弁護士白書2025年版 弁護士数の推移", url: "https://www.nichibenren.or.jp/library/pdf/document/statistics/2025/1-1-1.pdf" },
  { label: "法務省 令和8年司法試験の結果", url: "https://www.moj.go.jp/jinji/shihoushiken/jinji08_00307.html" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査 一般労働者 職種 第1表（法務従事者）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "弁護士の転職エージェント" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            弁護士の転職エージェント5社を公式サイトで比較｜弁護士求人の公開件数・インハウス・許可番号【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${AGENTS.length}社`, l: "弁護士求人の公開件数を公式サイトで確認した転職エージェント" },
              { v: "1,058件", l: `最も多かった弁護士求人の公開件数（${CHECKED}）` },
              { v: "3,756人", l: "企業内弁護士数（2026年6月・前年比+160人）" },
              { v: annual(614.5, 2265.5), l: "法務従事者の年収の目安（令和7年・当サイト計算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            弁護士の転職エージェントは、<strong>法律事務所とインハウス（企業内）の両方の求人を扱う法務・士業特化型</strong>が中心です。
            {CHECKED}に各公式サイトで弁護士求人の公開件数を確認したところ、リーガルジョブボード1,058件、弁護士転職.jp 1,010件、アガルートキャリア468件、NO-LIMIT 441件、MS Agent 346件でした。
            企業内弁護士は2026年6月時点で3,756人と増え続けており、インハウスを目指す場合は企業内の求人区分の件数も比べることが有効です。利用料は5社とも無料です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            各社の公式サイト・厚生労働省 人材サービス総合サイト・日本組織内弁護士協会・法務省の資料は、いずれも{CHECKED}に確認しました。求人件数は日々変わります。当サイトでは出典のない口コミや評価点は掲載していません。
          </p>
        </div>

        <h2>弁護士の転職エージェント5社の比較（公開求人数の多い順）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className="p-3 text-right">弁護士求人の公開件数</th>
                <th className="p-3 text-left">対象</th>
                <th className="p-3 text-left rounded-tr-lg">運営会社・許可番号</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((x) => (
                <tr key={x.name} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">
                    <a href={x.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{x.name}</a>
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">{x.jobs.toLocaleString("ja-JP")}件<br /><span className="text-[11px] text-text-muted">{x.note}</span></td>
                  <td className="p-3">{x.target}</td>
                  <td className="p-3">{x.company}<br /><span className="text-[11px] text-text-muted">有料職業紹介 {x.license}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各社公式サイトの弁護士求人の検索結果に表示された件数（{CHECKED}確認）。許可番号は厚生労働省 人材サービス総合サイト（令和8年11月1日現在の情報）で照合しました。NO-LIMITは同じページの説明文に「533件」、検索結果に「441件」と表示されていたため、検索結果の件数を掲載しています。
        </p>
        <div className="space-y-4 mb-10">
          {[
            { t: "インハウスを目指す人：企業内の求人区分の件数を比べる", d: "リーガルジョブボードはインハウスの区分で595件、NO-LIMITは26件でした。法律事務所の求人が中心のサービスと企業の求人が多いサービスがあるため、目指す勤務先の区分で件数を確認します。" },
            { t: "司法修習生：修習生向けの区分やサービスがあるかを確認する", d: "アガルートキャリアは「司法修習生可」の絞り込み、NO-LIMITは修習生向けの区分（2件）があり、弁護士転職.jpは学生・法科大学院生・司法修習生向けの別サービスを案内しています。" },
            { t: "実績の数字は注記と分母を確認する", d: "アガルートキャリアの「年収UP率80%」は「弊社支援で転職した方のうち、年収アップした方の割合（2025年度上半期実績）」という注記つきの数値です。各社の実績の数字を比べる際は、何を分母にした数字かを確認することが重要です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>企業内弁護士は2026年に3,756人・採用企業は1,552社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年（6月時点）</th>
                <th className={th}>企業内弁護士数</th>
                <th className="p-3 text-right rounded-tr-lg">前年からの増加</th>
              </tr>
            </thead>
            <tbody>
              {INHOUSE.map((x, i) => (
                <tr key={x.y} className={`border-b border-gray-100 ${i === INHOUSE.length - 1 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.v.toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right">{i === 0 ? "+145人" : `+${(x.v - INHOUSE[i - 1].v).toLocaleString("ja-JP")}人`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※日本組織内弁護士協会「企業内弁護士数の推移（2001年〜2026年）」（2026年7月調べ）。2021年は2,820人。2026年の登録弁護士総数48,106人は2026年6月30日現在の日弁連の弁護士名簿にもとづく値（外国法事務弁護士を除く）です。
        </p>
        <p className="mb-4">
          企業内弁護士の数は2022年から2026年までの4年間で791人増え、登録弁護士に占める割合は7.8%になりました。企業内弁護士を多く抱える企業の上位10社は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">企業名</th>
                <th className="p-3 text-right rounded-tr-lg">企業内弁護士数</th>
              </tr>
            </thead>
            <tbody>
              {TOP.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.r}位</td>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※日本組織内弁護士協会「企業内弁護士を多く抱える企業上位20社（2001年〜2026年）」の2026年6月の欄（採用企業数1,552社・採用人数計3,756人）。
        </p>

        <h2>法務従事者の年収の目安（令和7年 賃金構造基本統計調査）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={th}>所定内給与額（月）</th>
                <th className={th}>年間賞与など</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {WAGE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.m.toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.b.toLocaleString("ja-JP", { minimumFractionDigits: 1 })}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{annual(x.m, x.b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和7年 賃金構造基本統計調査 一般労働者 職種 第1表（職種番号1173 法務従事者・産業計）。年収の目安＝所定内給与額×12＋年間賞与その他特別給与額。男女計の平均年齢46.5歳・勤続12.6年・労働者数7,230人（推計）。
        </p>
        <p className="mb-10">
          法務従事者の年収の目安は{annual(614.5, 2265.5)}で、企業規模1,000人以上に限ると{annual(446.2, 2183.7)}でした。
          この統計は雇用されている人が対象で、事務所を経営する弁護士は含まれず、弁護士以外の法務の専門職も含む可能性があります。対象者数も少ないため、個別の求人の年収とは分けて目安として見てください。
          実際の提示年収は、各エージェントの求人票で経験年数ごとに確認することになります。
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
          <li><Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link></li>
          <li><Link href="/knowledge/nenshu-1000man-shokugyo/" className={link}>年収1000万円の職業</Link></li>
          <li><Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント（企業の法務担当者向け）</Link></li>
          <li><Link href="/knowledge/bengoshi-tenshokusaki/" className={link}>弁護士の転職先（企業内弁護士・任期付公務員の人数）</Link></li>
          <li><Link href="/review/agaroot-career/" className={link}>アガルートキャリア（公開求人の職種別集計）</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス向けの転職エージェント</Link></li>
          <li><Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/agent-urajijo/" className={link}>転職エージェントの裏事情（手数料と規制）</Link></li>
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
