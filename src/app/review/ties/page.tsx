import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";

const TITLE = "タイズの評判・口コミは？関西メーカー専門の転職エージェントを公式情報と厚労省データで確認【2026年12月】";

export const metadata: Metadata = {
  alternates: { canonical: "/review/ties/" },
  title: TITLE,
  description:
    "タイズの評判を、Googleマップの評価（4.6・250件）と厚生労働省に登録された就職者数（令和7年度1,836人）で確認しています。運営会社・許可番号・求人数・対象職種・費用・相談の流れを公式情報で整理しています（2026年12月28日更新）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "関西のメーカー転職を中心に支援するタイズについて、運営会社・許可番号・求人数・就職者数・口コミの傾向を整理しています。",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  datePublished: "2026-12-03",
  dateModified: "2026-12-28",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/ties/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "タイズとはどのような転職エージェントですか？",
    a: "株式会社タイズ（大阪市北区梅田、2005年7月設立）が運営する、メーカーへの転職に特化した転職エージェントです。会社概要では、事業内容を「メーカー業界およびコンサルティング業界に特化した人材紹介事業、採用代行事業」としています。公式サイトでは「創業以来、関西メーカー一筋に転職支援を行ってきた」と案内しており、現在は大阪本社のほかに関東営業所（東京都港区）と東海営業所（名古屋市）があります（2026年12月28日確認）。",
  },
  {
    q: "タイズの利用に費用はかかりますか？",
    a: "求職者の費用はかかりません。公式サイトの「ご登録から内定・退社、転職までの流れ」に「すべての転職支援サービスは無料です」と記載しています（2026年12月28日確認）。",
  },
  {
    q: "タイズの口コミ・評判はどうですか？",
    a: "Googleマップの「株式会社タイズ 大阪本社」の評価は4.6・250件です（2026年12月3日取得）。APIで本文を取得できた5件は★5が3件・★4が1件・★2が1件でした。高い評価は、レスポンスの早さ、企業ごとの面接対策と企業情報の提供、50代後半での転職でも細かくフォローを受けたという内容です。★2の投稿は、別の転職サイトで受けた書類選考免除のオファーが、タイズ経由の応募になったことで書類選考から始まり、見送りになったという内容でした。",
  },
  {
    q: "関西以外に住んでいても利用できますか？",
    a: "拠点は大阪本社・関東営業所・東海営業所の3か所で、求人検索では関西のほか北海道・東北から九州・沖縄、海外までの地域を条件に選べます。ただし、公式サイトは関西のメーカーを中心に支援してきたと案内しているため、希望する地域の求人がどの程度あるかは、登録後に担当者へご確認ください（2026年12月28日確認）。",
  },
  {
    q: "どのような職種が対象ですか？",
    a: "公式サイトでは、転職支援が可能な職種の例として、研究開発・設計、生産技術、生産管理、品質管理・保証、製造オペレーター・保全、SE・IT、営業、経営企画・事業企画、経理・財務を挙げています。技術職に限らず、メーカーの営業職や管理部門も対象です（2026年12月28日確認）。",
  },
  {
    q: "登録すれば必ず求人を紹介してもらえますか？",
    a: "必ずとは限りません。公式サイトの転職までの流れには「ご経験やご希望によっては、企業側へのご応募や面談などのサービスをご提供できない場合がございます」と記載されています。申し込み後は3営業日を目途に返信があると案内しています（2026年12月28日確認）。",
  },
  {
    q: "タイズの求人数はどのくらいですか？",
    a: "公式サイトのトップページでは、公開求人8,889件、非公開求人5,000件以上と表示されています（2026年12月28日確認）。公開求人は12月3日が8,569件、12月17日が8,603件で、増加しています。",
  },
  {
    q: "タイズから連絡が来ないのはなぜですか？",
    a: "公式サイトでは、申し込み後3営業日を目途に返信し、担当コンサルタントから電話かメールで面談の連絡を行うと案内しています。一方で、経験や希望によっては応募や面談のサービスを提供できない場合があるとも記載されています。3営業日を過ぎても連絡がない場合は、迷惑メールの設定を確認したうえで、大阪本社（06-6343-9391）へ問い合わせる方法があります（2026年12月28日確認）。",
  },
  {
    q: "すぐに転職しない場合や、連絡がしつこいと感じる場合はどうすればよいですか？",
    a: "公式サイトでは「転職しない方が良い人に無理に転職を勧めることはありません」と説明しており、すぐに転職しない人向けに、求人や業界の情報をLINEで受け取る方法も用意しています。連絡の頻度や手段の希望は、最初の面談で伝えることをおすすめします。なお、正当な理由なく連絡に返信しない場合は、サービスの提供を終了することがあると規約に定められています（2026年12月28日確認）。",
  },
  {
    q: "タイズを退会する方法は？",
    a: "2026年11月27日付の公式のお知らせでは、登録情報の削除や退会を希望する場合は、お問い合わせフォームまたはメール（privacy2026@ee-ties.com）で連絡するよう案内しています。個人情報に関する窓口として、電話（06-6343-9391、平日10時〜17時）も案内されています。退会専用の手続きページは、当サイトでは確認できませんでした（2026年12月28日確認）。",
  },
  {
    q: "タイズで個人情報の漏えいがあったというのは本当ですか？",
    a: "公式サイトは2026年11月27日に、マイページへの不正アクセスにより、メッセージ機能の利用者119件の情報が漏えいした可能性があると公表しています。12月15日には別の事案として、登録ページの設定不備により、メールアドレス39,051件などが委託先サービスへ送信され、広告運用事業者が閲覧できる状態だったと公表しました。いずれも対応は完了し、対象者には個別に連絡していると説明しています。詳しくは本ページの「個人情報に関する公式のお知らせ」をご覧ください（2026年12月28日確認）。",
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

const placements = [
  { year: "令和2年度", total: 509, leave: 3 },
  { year: "令和3年度", total: 1085, leave: 3 },
  { year: "令和4年度", total: 943, leave: 5 },
  { year: "令和5年度", total: 1146, leave: 9 },
  { year: "令和6年度", total: 1574, leave: 24 },
  { year: "令和7年度", total: 1836, leave: 8 },
];
const placementTotal = placements.reduce((s, p) => s + p.total, 0);

const hires2018 = [
  { company: "川崎重工業", n: 40, href: "/company/kawasaki-heavy/" },
  { company: "パナソニック", n: 35, href: "/company/panasonic/" },
  { company: "ダイキン工業", n: 29, href: "" },
  { company: "三菱電機", n: 29, href: "/company/mitsubishi-electric/" },
  { company: "住友電気工業", n: 26, href: "" },
  { company: "ダイフク", n: 21, href: "/company/daifuku/" },
];

const MHLW_URL =
  "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB102030.do?screenId=GICB102030&action=detail&detkey_Detail=27-%E3%83%A6-300393%2C0+++++";
const OFFICIAL_URL = "https://www.ee-ties.com/";

export default function TiesReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "タイズ" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            タイズの評判・口コミは？関西メーカー専門の転職エージェントを公式情報と厚労省データで確認
          </h1>
          <p className="text-xs text-text-muted mb-3">最終更新: 2026年12月28日（公式サイト・会社概要・お知らせ・利用規約と厚生労働省「人材サービス総合サイト」を12月28日、Googleマップを12月3日に確認）</p>
          <p className="text-text-secondary leading-relaxed">
            タイズは、株式会社タイズが運営するメーカー専門の転職エージェントです。大阪に本社を置き、関西のメーカーへの転職支援を中心に事業を行ってきました。
            本ページでは、運営会社・許可番号・求人数・対象職種・相談の流れを公式サイトで確認し、厚生労働省に登録された就職者数とGoogleマップの評価の傾向をあわせて整理しています。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">タイズの概要</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>関西を中心とするメーカーへの転職に特化しています</strong>。技術職のほか、メーカーの営業・経営企画・経理などの職種も対象です。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>厚生労働省に登録された令和7年度の就職者数は1,836人です</strong>。6か月以内の離職者は8人（当サイト算出で0.4%）と登録されています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>公開求人は8,889件、非公開求人は5,000件以上と表示されています</strong>（2026年12月28日時点）。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>Googleマップの評価は4.6・250件です</strong>。本文を確認できた投稿には、選考の進め方に不満を述べる★2の投稿も含まれていました。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の費用はかかりません</strong>。公式サイトに「すべての転職支援サービスは無料です」と記載しています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>2026年11月と12月に、個人情報に関するお知らせを2件公表しています</strong>。登録を検討している方は、<a href="#privacy-notice" className="underline">公表内容の整理</a>をご確認ください。</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "令和7年度の就職者数", value: "1,836人" },
            { label: "公開求人数（12/28時点）", value: "8,889件" },
            { label: "設立", value: "2005年7月" },
            { label: "求職者の費用", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="taiz" heading="タイズの公式サイトでメーカーの求人紹介を申し込む" note="すべての転職支援サービスは無料です（公式サイト「転職までの流れ」より）。" />

        <h2>タイズの基本データ【2026年12月28日確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">タイズ（Ties）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社</th><td className="px-3 py-2 border-b">株式会社タイズ（代表取締役 今井 良祐、従業員数140名）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">設立</th><td className="px-3 py-2 border-b">2005年7月</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">拠点</th><td className="px-3 py-2 border-b">大阪本社（大阪市北区梅田 ハービスENTオフィスタワー）／関東営業所（東京都港区港南）／東海営業所（名古屋市中村区名駅）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">拠点の開設時期</th><td className="px-3 py-2 border-b">関東は2023年8月3日に営業部の新設を、東海は2025年4月10日に名古屋への拠点開設を公式サイトで告知。東海営業所は2026年9月7日に現在の所在地へ移転</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">27-ユ-300393（許可年月日 平成18年7月1日）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">事業内容</th><td className="px-3 py-2 border-b">メーカー業界およびコンサルティング業界に特化した人材紹介事業、採用代行事業</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">対象職種の例</th><td className="px-3 py-2 border-b">研究開発・設計／生産技術／生産管理／品質管理・保証／製造オペレーター・保全／SE・IT／営業／経営企画・事業企画／経理・財務</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求人数</th><td className="px-3 py-2 border-b">公開求人8,889件／非公開求人5,000件以上</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">面談の方法</th><td className="px-3 py-2 border-b">対面または電話</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求職者の費用</th><td className="px-3 py-2 border-b">無料</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">グループ</th><td className="px-3 py-2 border-b">株式会社じげん（東証プライム・3679）の連結子会社</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={`${OFFICIAL_URL}about/company/`} className="underline">株式会社タイズ「会社概要」</a>・
          <a href={OFFICIAL_URL} className="underline">タイズ公式サイト（トップページ）</a>・
          <a href={`${OFFICIAL_URL}service/flow/`} className="underline">「ご登録から内定・退社、転職までの流れ」</a>・
          <a href={`${OFFICIAL_URL}news/`} className="underline">「お知らせ」</a>・
          <a href={`${OFFICIAL_URL}news/432834/`} className="underline">東海営業所の移転のお知らせ</a>（2026年12月28日確認）、
          許可年月日は<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」</a>（2026年12月28日確認）。
          グループ関係は、株式会社じげんの2025年5月12日付の適時開示で「当社の連結子会社の株式会社タイズ」と記載されていることによります。
        </p>

        <h2 id="placements">タイズの就職実績（厚生労働省の登録情報）</h2>
        <p className="text-sm text-text-secondary mb-4">
          有料職業紹介事業者は、紹介によって就職した人数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省「人材サービス総合サイト」に毎年登録しています。
          株式会社タイズ（許可番号27-ユ-300393）の登録内容は次のとおりです。いずれの年度も就職者全員が無期雇用として登録されています。離職者の割合は当サイトが算出しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">情報登録年度</th>
                <th className="text-right px-3 py-2 border-b">就職者数（全員無期雇用）</th>
                <th className="text-right px-3 py-2 border-b">6か月以内の離職者</th>
                <th className="text-right px-3 py-2 border-b">離職者の割合（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {placements.map((p) => (
                <tr key={p.year}>
                  <td className="px-3 py-2 border-b">{p.year}</td>
                  <td className="text-right px-3 py-2 border-b">{p.total.toLocaleString()}人</td>
                  <td className="text-right px-3 py-2 border-b">{p.leave}人</td>
                  <td className="text-right px-3 py-2 border-b">{((p.leave / p.total) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-4">
          <li><strong>就職者の推移：</strong>令和2年度の509人から令和7年度の1,836人へ、約3.6倍に増えています（当サイト算出）。6年度分の合計は{placementTotal.toLocaleString()}人です。</li>
          <li><strong>早期離職：</strong>6か月以内の離職者の割合は各年度0.3〜1.5%で、最も高いのは令和6年度の24人（1.5%）です。</li>
          <li><strong>手数料の実績：</strong>令和7年度に採用企業から受け取った手数料の実績率は、開発技術者32.9%・製造技術者33.0%・研究者32.1%などと登録されています。求職者が負担する費用ではありません。</li>
          <li><strong>数値の範囲：</strong>この数値は事業者全体の登録内容で、大阪本社・関東営業部・東海営業部のいずれの事業所ページにも同じ値が掲載されています（事業所ごとの確認は2026年12月3日）。登録上の取扱地域は国内のほか、タイ・インドネシア・インドです。タイとインドネシアは、現地に滞在する日本人の帰国後の就労支援を目的とすると記載されています。当サイトでは、登録内容の正確性を独自に検証することはできません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」職業紹介事業詳細（株式会社タイズ）</a>（令和8年12月1日現在の掲載情報を2026年12月28日に確認）。
          離職者の割合は「無期雇用のうち6か月以内の離職者÷うち無期雇用」で当サイトが算出した値です。
        </p>

        <h2>専門特化型の転職エージェントとの就職者数の比較</h2>
        <p className="text-sm text-text-secondary mb-3">
          当サイトで解説している専門特化型の転職エージェントのうち、運営会社の登録内容を同じ日に確認できた5社を、令和7年度の値で並べました。
          タイズの就職者数は5社のなかで最も多く、離職者の割合は最も低い水準です。ただし、対象とする業界や事業規模が異なるため、数値の大小がそのままサービスの良し悪しを示すものではありません。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">サービス（運営会社の許可番号）</th>
                <th className="text-left px-3 py-2 border-b">主な領域</th>
                <th className="text-right px-3 py-2 border-b">令和7年度の就職者数</th>
                <th className="text-right px-3 py-2 border-b">6か月以内の離職者の割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-teal/5"><td className="px-3 py-2 border-b font-bold">タイズ（27-ユ-300393）</td><td className="px-3 py-2 border-b">メーカー</td><td className="text-right px-3 py-2 border-b font-bold">1,836人</td><td className="text-right px-3 py-2 border-b">0.4%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/rex-advisors/" className="text-teal underline">レックスアドバイザーズ</Link>（13-ユ-300031）</td><td className="px-3 py-2 border-b">会計・税務・経理</td><td className="text-right px-3 py-2 border-b">558人</td><td className="text-right px-3 py-2 border-b">7.0%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/yamato-hc/" className="text-teal underline">ヤマトヒューマンキャピタル</Link>（13-ユ-309116）</td><td className="px-3 py-2 border-b">M&amp;A・ファンド・コンサル</td><td className="text-right px-3 py-2 border-b">478人</td><td className="text-right px-3 py-2 border-b">8.8%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/remedy/" className="text-teal underline">リメディ</Link>（13-ユ-312160）</td><td className="px-3 py-2 border-b">コンサル・M&amp;A・FAS</td><td className="text-right px-3 py-2 border-b">285人</td><td className="text-right px-3 py-2 border-b">7.0%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/newma/" className="text-teal underline">NewMA</Link>（27-ユ-304092）</td><td className="px-3 py-2 border-b">コンサル・M&amp;A</td><td className="text-right px-3 py-2 border-b">14人</td><td className="text-right px-3 py-2 border-b">0.0%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：厚生労働省「人材サービス総合サイト」の各社の職業紹介事業詳細（令和8年12月1日現在の掲載情報を2026年12月28日に確認）。離職者の割合は当サイトが算出しました。
        </p>

        <h2>タイズの特徴（公式サイトの記載）</h2>
        <div className="space-y-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">1. 担当者が企業と求職者の両方を受け持つ</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              公式サイトでは、コンサルタントが企業と求職者の両方を担当しているため、企業の情報に詳しく、書類選考の通過率が平均して高いと説明しています。
              同社はこの進め方を「アナログマッチング」と呼んでいます。通過率の具体的な数値は公表されていません。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">2. 大手メーカーへの採用実績を企業別に公表</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              公式サイトの「メーカー合格率No1企業多数」のページでは、2018年度の企業別の年間採用実績を次のとおり掲載しています。
              掲載されている実績は2018年度のもので、現在の実績ではない点にご注意ください。
            </p>
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-3 py-2 border-b">企業</th>
                    <th className="text-right px-3 py-2 border-b">年間採用実績（2018年度・同社公表）</th>
                  </tr>
                </thead>
                <tbody>
                  {hires2018.map((h) => (
                    <tr key={h.company}>
                      <td className="px-3 py-2 border-b">
                        {h.href ? <Link href={h.href} className="text-teal underline">{h.company}</Link> : h.company}
                      </td>
                      <td className="text-right px-3 py-2 border-b">{h.n}名</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">3. 公称値と根拠の記載</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              トップページには「10万人以上の利用実績」「転職実績シェアNo.1企業多数」と掲載されています。
              後者には「2023年度 中途採用シェア 弊社調べ」と注記があります。
              また、「中途入社人数がNo.1の企業一例」（2025年度 中途採用シェア、弊社調べ）として次の8社を挙げています。
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mt-2">
              <Link href="/company/murata/" className="text-teal underline">村田製作所</Link>／ダイキン工業／<Link href="/company/kubota/" className="text-teal underline">クボタ</Link>／住友電気工業／<Link href="/company/kepco/" className="text-teal underline">関西電力</Link>／<Link href="/company/screen-hd/" className="text-teal underline">SCREENホールディングス</Link>／椿本チエイン／日本電気硝子
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mt-2">
              ここでいう採用シェアは、代表インタビュー（MoreJob、2025年6月25日）の説明によると、ある企業の中途採用者のうちタイズが採用を支援した人の割合を指します。年間200人の採用のうち50人を支援した場合は25%です。
              企業ごとの割合や人数は公表されていないため、当サイトでは同社の公称値として扱っています。
            </p>
          </div>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">タイズ公式サイト（トップページ）</a>・<a href={`${OFFICIAL_URL}ties-service/no1/`} className="underline">「メーカーへの転職合格率No1企業多数」</a>・<a href="https://morejob.co.jp/mirai/ee-ties" rel="nofollow noopener" target="_blank" className="underline">MoreJobの代表インタビュー</a>（2026年12月28日確認）。上記は公式の案内であり、当サイトがサービスを利用して確かめた内容ではありません。
        </p>

        <h2>登録から入社までの流れ</h2>
        <ol className="space-y-2 text-sm text-text-secondary list-decimal pl-5 mb-3">
          <li><strong>転職支援サービスの申し込み：</strong>登録フォームから申し込みます。3営業日を目途に返信があると案内しています。</li>
          <li><strong>求人状況の確認：</strong>登録内容をもとに、現在の求人状況と合格の可能性を調べます。経験や希望によっては、応募や面談のサービスを提供できない場合があると記載しています。</li>
          <li><strong>コンサルタントとの面談（対面・電話）：</strong>価値観・経験・希望を聞いたうえで、求人の紹介や書類作成の助言を行います。</li>
          <li><strong>選考（書類・面接）：</strong>コンサルタントが志望企業に推薦し、日程調整と面接の助言を行います。</li>
          <li><strong>内定・退職交渉・入社：</strong>条件の確認、入社日の調整、退職交渉の助言を受けます。</li>
          <li><strong>入社後のフォロー：</strong>入社後もキャリアの相談に応じると案内しています。</li>
        </ol>
        {/* 2027-01-05 以降に外す */}
        <p className="text-sm text-text-secondary mb-3">
          <strong>年末年始の休業：</strong>タイズは2026年12月26日（土）から2027年1月3日（日）までを休業とし、期間中の問い合わせには1月4日（月）以降、順次対応すると告知しています。
          この期間に申し込んだ場合は、返信が年明けになります（<a href={`${OFFICIAL_URL}news/436093/`} className="underline">年末年始休業のお知らせ</a>、2026年12月28日確認）。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={`${OFFICIAL_URL}service/flow/`} className="underline">タイズ「ご登録から内定・退社、転職までの流れ」</a>（2026年12月28日確認）。
        </p>

        <h2 id="privacy-notice">個人情報に関する公式のお知らせ（2026年11月・12月）</h2>
        <p className="text-sm text-text-secondary mb-3">
          株式会社タイズは、個人情報の取り扱いに関するお知らせを2件公表しています。両者は別の事案と説明されています。内容を当サイトが整理しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b w-28">項目</th>
                <th className="text-left px-3 py-2 border-b">2026年11月27日公表</th>
                <th className="text-left px-3 py-2 border-b">2026年12月15日公表</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">内容</td><td className="px-3 py-2 border-b">マイページのメッセージ機能に第三者の不正アクセスがあり、情報が漏えいした可能性</td><td className="px-3 py-2 border-b">登録ページの設定不備などにより、登録者の情報が委託先サービスへ送信・保存され、広告運用事業者が閲覧できる状態だった（不正アクセスではないと説明）</td></tr>
              <tr><td className="px-3 py-2 border-b">対象と件数</td><td className="px-3 py-2 border-b">メッセージ機能の利用者119件（氏名、やり取りの内容、記載していた場合は電話番号）</td><td className="px-3 py-2 border-b">メールアドレス39,051件（2022年7月29日〜2026年12月4日）／氏名・電話番号・生年月日などの全部または一部1,609件（2025年8月6日〜2026年12月8日）。一部重複あり</td></tr>
              <tr><td className="px-3 py-2 border-b">対象外の情報</td><td className="px-3 py-2 border-b">履歴書・職務経歴書などのファイル</td><td className="px-3 py-2 border-b">パスワード、職務経歴書・履歴書の内容</td></tr>
              <tr><td className="px-3 py-2 border-b">被害の有無</td><td className="px-3 py-2 border-b">公表時点で、本件に起因する被害の報告は受けていないと説明</td><td className="px-3 py-2 border-b">公表時点で、広告運用事業者による窃取や二次利用の事実は確認されていないと説明</td></tr>
              <tr><td className="px-3 py-2 border-b">会社の対応</td><td className="px-3 py-2 border-b">11月26日に不正アクセスを防止する対応を完了。個人情報保護委員会へ報告し、対象者へ個別に連絡</td><td className="px-3 py-2 border-b">12月8日までに送信を停止し、閲覧権限を変更。個人情報保護委員会などへ速報を提出し、対象者へ順次メールで連絡</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          過去に登録した方で対象かどうかを確かめたい場合は、公式のお知らせに記載された問い合わせフォームまたはメール（privacy2026@ee-ties.com）へ連絡するよう案内されています。
          同社を装った不審なメールや電話への注意も呼びかけています。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：株式会社タイズ<a href={`${OFFICIAL_URL}news/435173/`} className="underline">「当社マイページへの不正アクセスによる個人情報漏えいの可能性について」（2026年11月27日）</a>・<a href={`${OFFICIAL_URL}news/435984/`} className="underline">「当社サービスの登録ページにおけるお客様の個人情報の不適切な取り扱いに関するお詫びとお知らせ」（2026年12月15日）</a>（いずれも2026年12月28日確認）。
        </p>

        <h2 id="reviews">タイズの口コミ・評判（Googleマップ）</h2>
        <p className="text-sm text-text-secondary mb-3">
          当サイトでは、提供元や評価の件数を確認できる投稿のみを対象にしています。2026年12月3日時点で件数と本文を確認できたのは、Googleマップの評価です。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">出典</th>
                <th className="text-left px-3 py-2 border-b">評価・件数</th>
                <th className="text-left px-3 py-2 border-b">投稿の内容（当サイトの要約）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-3 py-2 border-b">Googleマップ「株式会社タイズ 大阪本社」（大阪市北区梅田）</td>
                <td className="px-3 py-2 border-b">4.6・250件（APIで本文を取得できた5件：★5が3件・★4が1件・★2が1件、2026年8月〜11月の投稿）</td>
                <td className="px-3 py-2 border-b">
                  高い評価は、担当者のレスポンスが早く面接日程の調整が円滑だった、企業ごとの面接対策と企業情報の提供が丁寧だった、直接応募では書類で落ちていたが相談後は書類・面接とも通過した、50代後半での転職でも細かくフォローを受けた、という内容です。
                  ★2の投稿は、別の転職サイトで書類選考免除のオファーを受けた求人がタイズの管理する求人だったため、タイズに登録して書類選考から進むことになり見送られた、電話面談の際に周囲の音が気になった、という内容でした。同じ投稿では、技術系の資格や実務経験が豊富な人には好条件の求人が多いという評価も述べています。
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b">公式サイト「タイズのクチコミ」</td>
                <td className="px-3 py-2 border-b">—</td>
                <td className="px-3 py-2 border-b">転職成功者の声や採用企業の担当者のコメントが掲載されています。運営会社が選んで掲載しているもので、第三者の評価ではありません。</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b">コエテコキャリア（口コミサイト）</td>
                <td className="px-3 py-2 border-b">確認できず</td>
                <td className="px-3 py-2 border-b">アクセス制限により当日は内容を確認できませんでした。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>他の転職サイト経由の応募について：</strong>★2の投稿のように、転職サイトでスカウトを受けた求人が、実際には転職エージェントの扱う求人である場合があります。応募前に、選考がどの経路で進むのかを確認しておくことをおすすめします。</li>
          <li><strong>低い評価の内容：</strong>APIで取得できる本文は5件までで、250件のうち低い評価の件数や内容の全体は確認できていません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：Googleマップ「株式会社タイズ 大阪本社」（Google Places APIで2026年12月3日に取得。住所は公式サイトの会社概要と一致）、<a href={`${OFFICIAL_URL}reputation/`} className="underline">タイズ「タイズのクチコミ」</a>（2026年12月28日確認）。要約は当サイトによるもので、個人が特定される担当者名は掲載していません。
        </p>

        <h2>タイズが向いている人・他サービスと併用したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>関西のメーカーで、研究開発・設計・生産技術・品質保証などの技術職に就きたい人</li>
              <li>大手メーカーの選考について、企業側の情報をもとにした対策を受けたい人</li>
              <li>関西へのUターン転職を考えている人</li>
              <li>メーカーの営業・経営企画・経理など、技術職以外の職種を探している人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスとの併用を検討したい人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>関西以外の地域や、メーカー以外の業界の求人も比べたい人 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>や<Link href="/review/doda/" className="text-teal underline">doda</Link>が候補です</li>
              <li>名古屋・東海エリアでの転職を重視する人 →<Link href="/review/r4career/" className="text-teal underline">R4CAREER</Link>も比較対象になります</li>
              <li>メーカーの車載ソフト・組込み・DXなどIT職を探す人 →<Link href="/review/levtech/" className="text-teal underline">レバテックキャリア</Link>が候補です</li>
              <li>管理職・高度専門職としての市場価値を知りたい人 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>が候補です</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          メーカー各社の平均年収は<Link href="/company/maker-salary/" className="text-teal underline">メーカーの年収ランキング</Link>で比較しています。
        </p>

        <h2>タイズ よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>
          タイズは、2005年に大阪で設立され、関西を中心とするメーカーへの転職を支援してきた転職エージェントです。
          厚生労働省に登録された令和7年度の就職者数は1,836人で、当サイトが同じ日に確認した専門特化型5社のなかで最も多く、6か月以内の離職者の割合は0.4%でした。
          Googleマップの評価は4.6・250件で、本文を確認できた投稿には高い評価と低い評価の両方が含まれていました。求職者の費用はかかりません。2026年11月と12月に個人情報に関するお知らせを公表しているため、登録前に内容を確認し、希望する地域・職種の求人があるかを面談で確かめたうえで、総合型エージェントと併用することをおすすめします。
        </p>
        <p className="text-sm text-text-secondary mb-8">
          公式サイト：<a href={OFFICIAL_URL} className="text-teal underline">タイズ（ee-ties.com）</a>
          ご利用前に、公式サイトにて最新情報をご確認ください。
        </p>

        <FelmatCta slug="taiz" heading="タイズの公式サイトでメーカーの求人紹介を申し込む" note="すべての転職支援サービスは無料です（公式サイト「転職までの流れ」より）。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">タイズを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              メーカーの年収ランキング
            </Link>
            <Link href="/review/recruit-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リクルートエージェントの詳細
            </Link>
            <Link href="/review/r4career/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              R4CAREER(東海)の詳細
            </Link>
            <Link href="/review/rex-advisors/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              レックスアドバイザーズの詳細
            </Link>
            <Link href="/review/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェント一覧へ
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
