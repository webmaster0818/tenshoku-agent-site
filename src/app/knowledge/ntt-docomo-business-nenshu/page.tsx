import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ntt-docomo-business-nenshu/" },
  title: "NTTドコモビジネス（旧NTTコミュニケーションズ）の年収｜平均年収は非公表・中途の提示年収500万〜1,500万円・初任給【2026年】",
  description:
    "NTTドコモビジネス（旧NTTコミュニケーションズ）の年収を一次情報で整理しました。同社と親会社のNTTドコモは有価証券報告書を提出しておらず、平均年収は公表されていません。中途採用の募集5件の提示年収（500万〜1,500万円）、新卒初任給、NTTグループで平均給与を公表している3社との比較を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "NTTドコモビジネスの年収｜平均年収は非公表・中途の提示年収500万〜1,500万円",
    description: "NTTドコモビジネスの中途採用の提示年収、新卒初任給、従業員データ、NTTグループ各社の平均給与を一次情報で整理しています。",
  },
};

const CHECKED = "2026年12月3日";
const YUHO_URL = "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YCP3.pdf";
const PROFILE_URL = "https://www.ntt.com/about-us/company-profile.html";
const ESG_URL = "https://www.ntt.com/content/dam/nttcom/hq/jp/about-us/csr/report/pdf/esg_2025.pdf";
const RENAME_URL = "https://www.ntt.com/about-us/press-releases/news/article/2025/0509_3.html";
const FRESH_URL = "https://information.nttdocomo-fresh.jp/fresh/recruit/outline/";
const FRESH_GROUP_URL = "https://information.nttdocomo-fresh.jp/work/recruit/docomo-group/";
const CAREER_URL = "https://www.ntt.com/about-us/recruit/scout/";

// 中途採用の募集（HRMOS・会社名 NTTドコモビジネス株式会社）2026年12月3日確認
const jobs = [
  { t: "プロジェクトマネージャー／システムエンジニア（大規模セキュリティ案件）", r: "550万〜1,500万円", note: "担当者550万〜750万円／リーダー750万〜1,000万円／管理職候補・高度専門職1,000万〜1,500万円", url: "https://hrmos.co/pages/nttcom0033/jobs/1792050" },
  { t: "【管理職候補】国内大手生保会社向け保険業務システム開発プロジェクトマネージャー", r: "850万〜1,200万円", note: "", url: "https://hrmos.co/pages/nttcom0033/jobs/2097856870417891347" },
  { t: "公共分野の教育ICTソリューションを推進するプロジェクトマネージャー／ソリューションエンジニア", r: "600万〜1,000万円", note: "", url: "https://hrmos.co/pages/nttcom0033/jobs/1692734" },
  { t: "中堅中小企業・地方自治体への営業推進・提案", r: "500万〜900万円", note: "全国どこからでもリモートワーク可", url: "https://hrmos.co/pages/nttcom0033/jobs/1869340149714513923" },
  { t: "音声系サービス基盤の設計・開発エキスパート", r: "500万〜900万円", note: "", url: "https://hrmos.co/pages/nttcom0033/jobs/2042067856586211344" },
];

// 新卒（ドコモ新卒採用・募集者 株式会社NTTドコモ）初任給（住宅補助費42,000円を含む）
const fresh = [
  { k: "高卒", v: 318000 },
  { k: "短大・専門・高専卒", v: 324000 },
  { k: "大学了", v: 342000 },
  { k: "修士了", v: 354000 },
  { k: "博士了", v: 415660 },
];

// NTT株式会社 第41期 有価証券報告書（2026年3月期）の従業員の状況・最大人員会社等の状況
const group = [
  { k: "NTT株式会社（持株会社・単体）", n: "2,606人", age: 41.4, yrs: 15.6, pay: 10562434 },
  { k: "株式会社NTTデータ", n: "13,189人", age: 37.8, yrs: 13.0, pay: 9583906 },
  { k: "NTTビジネスソリューションズ株式会社", n: "10,981人", age: 47.2, yrs: 15.4, pay: 6919938 },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const thc = "p-3 text-right";
const link = "text-teal hover:underline";

const faqData = [
  {
    q: "NTTドコモビジネスの平均年収はいくらですか？",
    a: "公表されていません。NTTドコモビジネスと親会社の株式会社NTTドコモはいずれも有価証券報告書を提出しておらず（NTT株式会社 第41期 有価証券報告書「関係会社の状況」）、NTT株式会社の有価証券報告書にも同社の平均年間給与の記載はありません。参考として、中途採用の募集5件で示されている年収は500万〜1,500万円です（2026年12月3日確認）。",
  },
  {
    q: "NTTコミュニケーションズとNTTドコモビジネスは同じ会社ですか？",
    a: "同じ会社です。NTTコミュニケーションズ株式会社は2025年7月1日付でNTTドコモビジネス株式会社に社名を変更しました（2025年5月9日 同社発表）。2022年7月には、NTTドコモの法人事業が同社に統合されています。",
  },
  {
    q: "NTTドコモビジネスの初任給はいくらですか？",
    a: "新卒採用はNTTドコモとの共同の「ドコモ新卒採用」で行われ、募集者は株式会社NTTドコモです。募集要項の初任給は大学了342,000円、修士了354,000円で、独身・首都圏の住宅補助費42,000円を含む金額です（2026年4月以降入社の方が対象）。",
  },
  {
    q: "NTTドコモビジネスの従業員数と平均年齢は？",
    a: "従業員数は9,150名（2026年6月末現在・同社 会社概要）、NTTドコモビジネスグループ全体で17,200名です。同社のESGデータ2025では、単体の平均年齢は42.4歳、平均勤続年数は17.3年（2024年度）です。",
  },
  {
    q: "NTTドコモビジネスの男女の賃金の差異は？",
    a: "NTT株式会社の有価証券報告書（2026年3月期）では、NTTドコモビジネスの男女の賃金の差異は全労働者90.1%、うち正規雇用労働者76.6%、うち非正規雇用労働者87.9%です。管理職に占める女性労働者の割合は4.1%、男性労働者の育児休業取得率は80.0%です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "NTT株式会社 第41期 有価証券報告書（2026年3月期・EDINET S100YCP3）関係会社の状況・主要な設備の状況・従業員の状況・最大人員会社等の状況・連結子会社の女性活躍指標", url: YUHO_URL },
  { label: "NTTドコモビジネス 会社概要", url: PROFILE_URL },
  { label: "NTTドコモビジネス ESGデータ2025（2024年度実績・単体）", url: ESG_URL },
  { label: "NTTコミュニケーションズ「社名、コーポレートブランドロゴの変更に関するお知らせ」（2025年5月9日）", url: RENAME_URL },
  { label: "ドコモ新卒採用 募集要項（募集者 株式会社NTTドコモ）", url: FRESH_URL },
  { label: "ドコモ新卒採用 ドコモグループの採用について", url: FRESH_GROUP_URL },
  { label: "NTTドコモビジネス キャリア採用（HRMOS 掲載の募集要項）", url: CAREER_URL },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "NTTドコモビジネスの年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            NTTドコモビジネス（旧NTTコミュニケーションズ）の年収｜平均年収は非公表・中途の提示年収は500万〜1,500万円
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "非公表", l: "平均年収（有価証券報告書の提出なし）" },
              { v: "500万〜1,500万円", l: "中途採用の募集5件の提示年収（当サイト調べ）" },
              { v: "342,000円", l: "大学了の初任給（住宅補助42,000円を含む）" },
              { v: "9,150名", l: "従業員数（2026年6月末・グループ17,200名）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            NTTドコモビジネス（2025年7月1日にNTTコミュニケーションズから社名変更）の<strong>平均年収は公表されていません</strong>。同社と親会社の株式会社NTTドコモは有価証券報告書を提出しておらず、NTT株式会社の有価証券報告書にも同社の平均年間給与は載っていないためです。
            年収の手がかりになる一次情報は、<strong>中途採用の募集要項に書かれた提示年収（当サイトで確認した5件で500万〜1,500万円）</strong>と、新卒の初任給（大学了342,000円）です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            提示年収は募集ごとの幅で、実際の年収は経験・評価により決まります。インターネット上で「NTTドコモビジネスの平均年収」として示される数値の多くは、口コミの集計や推計で、会社の公表値ではありません。{CHECKED}に各資料を確認しています。
          </p>
        </div>

        <h2>中途採用の提示年収（募集要項5件）</h2>
        <p>
          NTTドコモビジネスの<a href={CAREER_URL} target="_blank" rel="noopener noreferrer" className={link}>キャリア採用ページ</a>から掲載されている募集要項（HRMOS・会社名 NTTドコモビジネス株式会社）のうち、年収の記載がある5件です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">募集職種</th>
                <th className={thc}>提示年収</th>
                <th className="p-3 text-left rounded-tr-lg">補足</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((x) => (
                <tr key={x.url} className="border-b border-gray-100">
                  <td className="p-3"><a href={x.url} target="_blank" rel="nofollow noopener noreferrer" className={link}>{x.t}</a></td>
                  <td className={`${thc} whitespace-nowrap`}>{x.r}</td>
                  <td className="p-3 text-xs">{x.note || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          5件の下限はいずれも500万円以上で、管理職候補・高度専門職の募集では1,000万円を超える上限が示されています。セキュリティ案件の募集では、担当者550万〜750万円、リーダー750万〜1,000万円、管理職候補・高度専門職1,000万〜1,500万円と、役割ごとの年収の幅が明記されています。
          募集要項には、共通して「有給休暇20日間」「特別手当（業績給）、リモートワーク手当等」「NTT企業年金」の記載があります。募集は随時入れ替わるため、応募時は最新の要項をご確認ください。
        </p>

        <h2>新卒の初任給（ドコモ新卒採用）</h2>
        <p>
          2027年度入社の新卒採用は、NTTドコモとNTTドコモビジネスの両社による「ドコモ新卒採用」として行われ、募集者は株式会社NTTドコモです（<a href={FRESH_GROUP_URL} target="_blank" rel="noopener noreferrer" className={link}>ドコモ新卒採用</a>）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">学歴</th>
                <th className={thc}>初任給（住宅補助を含む）</th>
                <th className="p-3 text-right rounded-tr-lg">住宅補助を除いた額（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {fresh.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{yen(x.v)}</td>
                  <td className={thc}>{yen(x.v - 42000)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={FRESH_URL} target="_blank" rel="noopener noreferrer" className={link}>ドコモ新卒採用 募集要項</a>。2026年4月以降入社の方が対象です。博士了はグレード4、それ以外はグレード6で採用した場合の金額で、独身・首都圏の住宅補助費42,000円を含みます。
        </p>
        <p className="mb-10">
          賞与は「年2回（6月・12月）など」、昇給は年1回、年次有給休暇は年間20日（最大40日まで保有可）と記載されています。賞与の金額は公表されていないため、初任給から新卒1年目の年収を算出することはできません。
        </p>

        <h2>NTTグループで平均給与を公表している会社との比較</h2>
        <p>
          NTT株式会社の有価証券報告書（2026年3月期）には、持株会社のほか、グループで従業員数が最も多い会社と次に多い会社の平均年間給与が載っています。NTTドコモビジネスの値は載っていませんが、グループ内の水準の参考になります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className={thc}>従業員数</th>
                <th className={thc}>平均年齢</th>
                <th className={thc}>平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {group.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.n}</td>
                  <td className={thc}>{x.age}歳</td>
                  <td className={thc}>{x.yrs.toFixed(1)}年</td>
                  <td className={thc}>{yen(x.pay)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={YUHO_URL} target="_blank" rel="nofollow noopener noreferrer" className={link}>NTT株式会社 第41期 有価証券報告書</a>「従業員の状況」。平均年間給与は基準内・基準外給与及び賞与を含みます。
        </p>
        <p className="mb-10">
          持株会社のNTT株式会社は約1,056万円、NTTデータは約958万円、NTTビジネスソリューションズは約692万円で、同じNTTグループでも会社によって300万円以上の差があります。NTTドコモビジネスの水準はこの資料からは分かりません。
          各社の詳細は<Link href="/company/ntt/" className="text-teal font-bold hover:underline">NTT（持株会社）の転職ガイド</Link>・<Link href="/company/nttdata/" className="text-teal font-bold hover:underline">NTTデータグループの転職ガイド</Link>にまとめています。
        </p>

        <h2>NTTドコモビジネスの会社データ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={thc}>値</th>
                <th className="p-3 text-left rounded-tr-lg">出典・時点</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">従業員数（単体）</td><td className={thc}>9,150名</td><td className="p-3 text-xs">会社概要（2026年6月末現在）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">従業員数（単体）</td><td className={thc}>9,131人</td><td className="p-3 text-xs">NTT有価証券報告書 主要な設備の状況（2026年3月31日現在）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">グループ全体の従業員数</td><td className={thc}>17,200名</td><td className="p-3 text-xs">会社概要（2026年6月末現在）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className={thc}>42.4歳</td><td className="p-3 text-xs">ESGデータ2025（2024年度・単体）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均勤続年数</td><td className={thc}>17.3年</td><td className="p-3 text-xs">ESGデータ2025（2024年度・単体）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均総労働時間</td><td className={thc}>1,954時間</td><td className="p-3 text-xs">ESGデータ2025（2024年度・単体）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">離職率</td><td className={thc}>1.8%</td><td className="p-3 text-xs">ESGデータ2025（2024年度・単体）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">管理職に占める女性労働者の割合</td><td className={thc}>4.1%</td><td className="p-3 text-xs">NTT有価証券報告書（2026年3月期）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">男性労働者の育児休業取得率</td><td className={thc}>80.0%</td><td className="p-3 text-xs">NTT有価証券報告書（2026年3月期）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">男女の賃金の差異（全労働者／正規／非正規）</td><td className={thc}>90.1%／76.6%／87.9%</td><td className="p-3 text-xs">NTT有価証券報告書（2026年3月期）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">資本金</td><td className={thc}>2,309億円</td><td className="p-3 text-xs">会社概要</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          平均勤続年数17.3年・離職率1.8%（2024年度）は、長く勤める社員が多いことを示しています。男女の賃金の差異は、男性の賃金に対する女性の賃金の割合で、正規雇用労働者では76.6%です。
          管理職に占める女性の割合は、NTT有価証券報告書の値（4.1%）とESGデータの女性管理者比率（12.4%・別の集計範囲）で異なるため、比べる際は集計範囲をご確認ください。
        </p>

        <h2>社名変更と事業の統合</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>2022年：NTTコミュニケーションズとNTTコムウェアがNTTドコモの配下に集約されました（<a href="https://www.ntt.com/about-us/company-profile/keyfacts.html" target="_blank" rel="noopener noreferrer" className={link}>同社沿革</a>）。2022年7月1日には、NTTドコモの法人事業がNTTコミュニケーションズに統合されています（<a href="https://www.docomo.ne.jp/info/notice/page/220629_00_m.html" target="_blank" rel="noopener noreferrer" className={link}>NTTドコモ 2022年6月29日のお知らせ</a>）。</li>
          <li>2025年5月9日：NTTコミュニケーションズが、2025年7月1日付でNTTドコモビジネス株式会社に社名を変更すると発表しました（<a href={RENAME_URL} target="_blank" rel="noopener noreferrer" className={link}>同社発表</a>）。</li>
          <li>2025年7月1日：NTTドコモビジネス株式会社に商号を変更しました。同日、NTTコムウェアもNTTドコモソリューションズに商号を変更しています（NTT有価証券報告書「関係会社の状況」注記）。NTTコムウェアは統合されておらず、別の会社です。</li>
        </ul>

        <h2>年収を確かめるときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>NTTドコモビジネスの平均年収として出回っている数値は、会社の公表値ではありません。根拠を確認できる値は、募集要項の提示年収と新卒の初任給です。</li>
          <li>新卒採用はNTTドコモとの共同採用のため、採用サイトに掲載されている数値がどちらの会社のものかを確かめてからご覧ください。</li>
          <li>中途採用の提示年収は募集ごとに異なります。気になる職種がある場合は、募集要項の年収の幅と、求められる経験・役割（担当者・リーダー・管理職候補）を合わせてご確認ください。</li>
          <li>通信・ITの大手企業への転職は、<Link href="/type/high-class/" className="text-teal underline">ハイクラス転職エージェントの比較</Link>、スカウト型の<Link href="/review/ambi/" className="text-teal underline">AMBI（アンビ）の評判</Link>や<Link href="/knowledge/nttdata-dai2-shinsotsu/" className="text-teal underline">NTTデータに第二新卒で入れるか</Link>も参考になります。</li>
        </ul>

        <h2>NTTドコモビジネスの年収 よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          NTTドコモビジネス（旧NTTコミュニケーションズ）は有価証券報告書を提出していないため、平均年収は公表されていません。当サイトで確認した中途採用の募集5件の提示年収は500万〜1,500万円、新卒の初任給は大学了342,000円（住宅補助42,000円を含む）です。
          NTTグループでは、持株会社が約1,056万円、NTTデータが約958万円と公表しています。応募を検討する場合は、募集要項の年収の幅を確認したうえで、<Link href="/review/" className="text-teal underline">転職エージェント</Link>に職種ごとの水準を相談する方法もあります。
        </p>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
