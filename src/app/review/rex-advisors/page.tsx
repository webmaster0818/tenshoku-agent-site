import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";

const TITLE = "レックスアドバイザーズの評判・口コミは？会計士・税理士・経理の転職支援を公式情報と厚労省データで確認【2026年12月】";

export const metadata: Metadata = {
  alternates: { canonical: "/review/rex-advisors/" },
  title: TITLE,
  description:
    "レックスアドバイザーズの評判を、Googleマップの投稿と厚生労働省に登録された就職者数（令和7年度558人）で確認しています。運営会社・許可番号・対象資格・求職者の費用・相談の流れを公式情報で整理しています（2026年12月28日更新）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "公認会計士・税理士・経理・財務の転職支援を行うレックスアドバイザーズについて、運営会社・許可番号・就職者数・口コミの確認状況を整理しています。",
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/rex-advisors/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "レックスアドバイザーズとはどのような転職エージェントですか？",
    a: "株式会社レックスアドバイザーズ（東京都千代田区、2002年10月設立）が運営する、公認会計士・税理士・経理・財務の転職支援に特化した転職エージェントです。同社の沿革では、2004年4月に人材紹介事業を開始し、2006年10月に公認会計士・税理士、経理財務系の人材紹介に特化したと記載しています。求職者向けサイトは「career-adv.jp」です（2026年12月28日確認）。",
  },
  {
    q: "レックスアドバイザーズの利用に費用はかかりますか？",
    a: "求職者の費用はかかりません。求職者向けサイトでは、転職エージェントの費用を「完全無料（企業側から紹介料を得る）」と案内しています。職業安定法により、職業紹介事業者は原則として求職者から手数料を受け取ることができません（2026年12月28日確認）。",
  },
  {
    q: "レックスアドバイザーズの口コミ・評判はどうですか？",
    a: "2026年12月3日時点で当サイトが件数を確認できた第三者の投稿は、Googleマップの東京本社の1件（★1・本文なし）のみで、評判の傾向を判断できる量はありません。口コミサイト「コエテコキャリア」はアクセスが制限されており、当日は内容を確認できませんでした。客観的な指標として、厚生労働省「人材サービス総合サイト」に登録された就職者数（令和7年度558人）と、公式サイトが公表する転職サポート満足度（2021年1月〜2025年12月の回答999件で96%以上・同社調べ）を本ページに掲載しています。",
  },
  {
    q: "どのような資格・職種の人が対象ですか？",
    a: "公式サイトの人材紹介事業の説明では、公認会計士・税理士と、管理部門人材（経理・財務・総務・人事・法務・経営企画・内部監査等）を対象としています。求人検索では、公認会計士・会計士試験合格・税理士・税理士科目合格・USCPA・簿記1級・簿記2級を条件に選べます。紹介先は会計事務所・税理士法人、監査法人、財務系コンサルティングファーム、事業会社などです（2026年12月28日確認）。",
  },
  {
    q: "地方在住でも利用できますか？",
    a: "拠点は東京本社・大阪支社・名古屋支社・岡山オフィス・福岡オフィスの5か所です。求人検索は全国47都道府県と海外を勤務地として選べます。よくある質問では、LINE・メール・電話でのサポートや、平日夜間・休日の打ち合わせにも対応すると案内しています。希望する地域に求人があるかは、登録前に求人検索でご確認ください（2026年12月28日確認）。",
  },
  {
    q: "登録したら必ず転職しなければなりませんか？",
    a: "いいえ。公式サイトのよくある質問では、登録したからといって必ず転職しなければならないわけではなく、情報収集のための相談も受け付けていると案内しています。他の転職サービスとの併用も「問題ございません」と記載しています（2026年12月28日確認）。",
  },
  {
    q: "求人数は公開されていますか？",
    a: "2026年12月28日時点で、求職者向けサイトのトップページ・求人検索ページに求人の総数は表示されていませんでした。当サイトでは、確認できない数値は掲載していません。",
  },
  {
    q: "在職中でも利用できますか？登録後の連絡はいつ来ますか？",
    a: "利用できます。公式サイトのよくある質問では、平日夜間や休日の打ち合わせに対応し、企業とのやり取りも同社が代行すると案内しています。登録後は3営業日以内に担当者から連絡があると記載されています（2026年12月28日確認）。",
  },
  {
    q: "連絡がしつこいと感じたときはどうすればよいですか？",
    a: "利用規約では、電子メール・郵便・電話・FAXなどで連絡することに登録者があらかじめ同意する扱いになっています。一方、よくある質問ではLINE・メール・電話でのサポートが可能と案内しているため、希望する連絡手段や時間帯を最初の打ち合わせで伝えることをおすすめします。なお、正当な理由なく連絡に返信しない場合や、支援の開始通知から1か月を過ぎても連絡がない場合は、サービスの提供を終了することがあると規約に定められています（2026年12月28日確認）。",
  },
  {
    q: "退会（登録の解除）や個人情報の削除はできますか？",
    a: "公式サイトに退会専用の手続きの案内は見当たりませんが、利用規約には、個人情報の開示・訂正・削除を希望する場合の申出先として「個人情報相談窓口」（電話03-5510-1131、info@career-adv.jp）が記載されています。本人確認のうえで速やかに対応するとしています（2026年12月28日確認）。",
  },
  {
    q: "科目合格者や税務未経験、30代・40代でも相談できますか？",
    a: "相談できます。公式サイトのよくある質問では、税理士試験の科目合格者の利用や、税理士資格・税務経験のない人の登録も受け付けると案内しています。未経験から経理を目指す場合は、日商簿記2級以上の取得（または勉強中）などが評価の対象になると説明しています。日本人材紹介事業協会の会員企業ページでは、同社の人材紹介の対象を「30代〜50代」としています（2026年12月28日確認）。",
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
  { year: "令和2年度", total: 492, muki: 492, leave: 25 },
  { year: "令和3年度", total: 470, muki: 470, leave: 24 },
  { year: "令和4年度", total: 414, muki: 414, leave: 45 },
  { year: "令和5年度", total: 533, muki: 533, leave: 32 },
  { year: "令和6年度", total: 495, muki: 495, leave: 42 },
  { year: "令和7年度", total: 558, muki: 558, leave: 39 },
];
const placementTotal = placements.reduce((s, p) => s + p.total, 0);

const MHLW_URL =
  "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB102030.do?screenId=GICB102030&action=detail&detkey_Detail=13-%E3%83%A6-300031%2C0+++++";
const OFFICIAL_URL = "https://www.career-adv.jp/";
const CORP_URL = "https://www.rex-adv.co.jp/";

export default function RexAdvisorsReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "レックスアドバイザーズ" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            レックスアドバイザーズの評判・口コミは？会計士・税理士・経理の転職支援を公式情報と厚労省データで確認
          </h1>
          <p className="text-xs text-text-muted mb-3">最終更新: 2026年12月28日（公式サイト・会社情報・沿革・利用規約と日本人材紹介事業協会の会員企業ページと厚生労働省「人材サービス総合サイト」を12月28日、Googleマップを12月3日に確認）</p>
          <p className="text-text-secondary leading-relaxed">
            レックスアドバイザーズは、株式会社レックスアドバイザーズが運営する公認会計士・税理士・経理・財務分野の転職エージェントです。
            本ページでは、運営会社・許可番号・対象資格・求職者の費用・相談の流れを公式サイトで確認し、厚生労働省に登録された就職者数と、確認できた口コミの状況をあわせて整理しています。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">レックスアドバイザーズの概要</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>公認会計士・税理士・経理・財務に特化した転職エージェントです</strong>。2006年10月から会計・経理財務系の人材紹介に特化していると沿革に記載しています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>厚生労働省に登録された令和7年度の就職者数は558人です</strong>。令和2〜7年度の6年度分の合計は{placementTotal.toLocaleString()}人です（当サイト集計）。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>厚生労働省委託事業の「職業紹介優良事業者」に認定されています</strong>（認定日2026年2月17日、認定期間2026年4月1日〜2029年3月31日）。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の費用はかかりません</strong>。紹介料は採用企業が支払う仕組みです。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>第三者の口コミは、件数を確認できたものが1件のみです</strong>。評判は、本ページの就職実績とあわせてご判断ください。</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "令和7年度の就職者数", value: "558人" },
            { label: "人材紹介事業の開始", value: "2004年4月" },
            { label: "拠点", value: "全国5か所" },
            { label: "求職者の費用", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="rex" heading="レックスアドバイザーズの公式サイトで非公開求人の紹介を申し込む" note="転職支援サービスの利用は無料です（求職者向けサイトの案内より）。" />

        <h2>レックスアドバイザーズの基本データ【2026年12月28日確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">レックスアドバイザーズ（REX）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社</th><td className="px-3 py-2 border-b">株式会社レックスアドバイザーズ（代表取締役 岡村 康男）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">設立</th><td className="px-3 py-2 border-b">2002年10月（資本金6,000万円）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">従業員数</th><td className="px-3 py-2 border-b">104人（うち人材紹介部門50人。日本人材紹介事業協会の会員企業ページの記載）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">拠点</th><td className="px-3 py-2 border-b">東京本社（千代田区平河町）／大阪支社（大阪市北区梅田）／名古屋支社（名古屋市中区栄）／岡山オフィス（岡山市北区）／福岡オフィス（福岡市中央区天神）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-300031（許可年月日 平成16年4月1日）／労働者派遣事業 派13-310252</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">対象</th><td className="px-3 py-2 border-b">公認会計士・税理士（科目合格者を含む）・USCPA・簿記1級/2級保有者、経理・財務・総務・人事・法務・経営企画・内部監査などの管理部門人材</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">対象の年代・紹介の形態</th><td className="px-3 py-2 border-b">30代〜50代／一般登録型とサーチ型（同協会の会員企業ページの記載。年齢による利用制限は、求職者向けサイトには記載されていません）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">主な紹介先</th><td className="px-3 py-2 border-b">会計事務所・税理士法人／監査法人／財務系コンサルティングファーム／法律事務所／事業会社の管理部門</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">サポートの方法</th><td className="px-3 py-2 border-b">打ち合わせ（面談）・電話・メール・LINE</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求職者の費用</th><td className="px-3 py-2 border-b">無料</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">関連サービス</th><td className="px-3 py-2 border-b">人材派遣（会計・特許・法律業界）／求人媒体「アカナビ」（会計事務所・経理の女性・主婦向け）／会計人ニュースメディア「KaikeiZine」</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">認定</th><td className="px-3 py-2 border-b">職業紹介優良事業者（認定期間2026年4月1日〜2029年3月31日）／公式サイトに「えるぼし」「くるみん」の認定マークを掲載（女性活躍推進・子育て支援に関する企業としての認定で、転職支援の質を評価するものではありません）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">上場</th><td className="px-3 py-2 border-b">2026年7月 東京証券取引所 TOKYO PRO Market（証券コード 602A）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求人数</th><td className="px-3 py-2 border-b">求職者向けサイトに総数の表示なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={`${CORP_URL}company`} className="underline">株式会社レックスアドバイザーズ「会社情報」</a>・
          <a href={`${CORP_URL}company/history`} className="underline">「沿革」</a>・
          <a href={`${CORP_URL}services/career`} className="underline">「人材紹介事業」</a>・
          <a href={OFFICIAL_URL} className="underline">求職者向けサイト（career-adv.jp）</a>・
          <a href="https://www.career-adv.jp/page/1020/" className="underline">「職業紹介優良事業者」の認定のお知らせ</a>・
          <a href="https://www.jesra.or.jp/search/1207" rel="nofollow noopener" target="_blank" className="underline">日本人材紹介事業協会「会員企業検索」</a>（2026年12月28日確認）、
          許可年月日は<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」</a>（2026年12月28日確認）。
          TOKYO PRO Marketは、特定投資家（プロ投資家）向けの市場です。
        </p>

        <h2 id="placements">レックスアドバイザーズの就職実績（厚生労働省の登録情報）</h2>
        <p className="text-sm text-text-secondary mb-4">
          有料職業紹介事業者は、紹介によって就職した人数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省「人材サービス総合サイト」に毎年登録しています。
          株式会社レックスアドバイザーズ（許可番号13-ユ-300031）の登録内容は次のとおりです。離職者の割合は当サイトが算出しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">情報登録年度</th>
                <th className="text-right px-3 py-2 border-b">就職者数（4か月以上の有期・無期）</th>
                <th className="text-right px-3 py-2 border-b">うち無期雇用</th>
                <th className="text-right px-3 py-2 border-b">無期雇用のうち6か月以内の離職者</th>
                <th className="text-right px-3 py-2 border-b">離職者の割合（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {placements.map((p) => (
                <tr key={p.year}>
                  <td className="px-3 py-2 border-b">{p.year}</td>
                  <td className="text-right px-3 py-2 border-b">{p.total}人</td>
                  <td className="text-right px-3 py-2 border-b">{p.muki}人</td>
                  <td className="text-right px-3 py-2 border-b">{p.leave}人</td>
                  <td className="text-right px-3 py-2 border-b">{((p.leave / p.muki) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-4">
          <li><strong>就職者の推移：</strong>令和2年度以降は毎年400〜500人台で推移しており、令和7年度の558人は6年度のうち最多です。6年度分の合計は{placementTotal.toLocaleString()}人で、いずれの年度も就職者全員が無期雇用として登録されています。</li>
          <li><strong>早期離職：</strong>令和7年度は39人（7.0%）でした。6年度のうち最も高いのは令和4年度の45人（10.9%）です。</li>
          <li><strong>手数料の実績：</strong>令和7年度に採用企業から受け取った手数料の実績率は、「会計事務の職業」で36.0%、「経営・金融・保険の専門的職業」で37.2%と登録されています。求職者が負担する費用ではありません。</li>
          <li><strong>数値の範囲：</strong>この数値は事業者全体の登録内容で、東京本社・大阪支社・名古屋支社・福岡オフィスのいずれの事業所ページにも同じ値が掲載されています（事業所ごとの確認は2026年12月3日）。当サイトでは、登録内容の正確性を独自に検証することはできません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」職業紹介事業詳細（株式会社レックスアドバイザーズ）</a>（令和8年12月1日現在の掲載情報を2026年12月28日に確認）。
          離職者の割合は「無期雇用のうち6か月以内の離職者÷うち無期雇用」で当サイトが算出した値です。
        </p>

        <h2>専門特化型の転職エージェントとの就職者数の比較</h2>
        <p className="text-sm text-text-secondary mb-3">
          当サイトで解説している専門特化型の転職エージェントのうち、運営会社の登録内容を同じ日に確認できた5社を、令和7年度の値で並べました。
          対象とする業界や事業規模が異なるため、数値の大小がそのままサービスの良し悪しを示すものではありません。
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
              <tr><td className="px-3 py-2 border-b"><Link href="/review/ties/" className="text-teal underline">タイズ</Link>（27-ユ-300393）</td><td className="px-3 py-2 border-b">メーカー</td><td className="text-right px-3 py-2 border-b">1,836人</td><td className="text-right px-3 py-2 border-b">0.4%</td></tr>
              <tr className="bg-teal/5"><td className="px-3 py-2 border-b font-bold">レックスアドバイザーズ（13-ユ-300031）</td><td className="px-3 py-2 border-b">会計・税務・経理</td><td className="text-right px-3 py-2 border-b font-bold">558人</td><td className="text-right px-3 py-2 border-b">7.0%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/yamato-hc/" className="text-teal underline">ヤマトヒューマンキャピタル</Link>（13-ユ-309116）</td><td className="px-3 py-2 border-b">M&amp;A・ファンド・コンサル</td><td className="text-right px-3 py-2 border-b">478人</td><td className="text-right px-3 py-2 border-b">8.8%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/remedy/" className="text-teal underline">リメディ</Link>（13-ユ-312160）</td><td className="px-3 py-2 border-b">コンサル・M&amp;A・FAS</td><td className="text-right px-3 py-2 border-b">285人</td><td className="text-right px-3 py-2 border-b">7.0%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/newma/" className="text-teal underline">NewMA</Link>（27-ユ-304092）</td><td className="px-3 py-2 border-b">コンサル・M&amp;A</td><td className="text-right px-3 py-2 border-b">14人</td><td className="text-right px-3 py-2 border-b">0.0%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：厚生労働省「人材サービス総合サイト」の各社の職業紹介事業詳細（令和8年12月1日現在の掲載情報を2026年12月28日に確認）。離職者の割合は当サイトが算出しました。
        </p>

        <h2>レックスアドバイザーズの特徴（公式サイトの記載）</h2>
        <div className="space-y-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">1. 会計・経理分野に絞った求人と担当者</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              公式サイトでは「会計士、税理士専門の転職エージェント」として、会計業界の転職動向を把握したコンサルタントが担当すると案内しています。
              求人は監査法人・会計事務所・税理士法人・コンサルティングファーム・事業会社に分けて検索でき、業務委託・非常勤（スポット）の求人も扱っています。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">2. 転職するかどうかの段階から相談できる</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              公式サイトでは、転職するべきか・いつ転職するかという検討段階の相談、応募書類の作成、面接対策、選考日程の調整、年収などの条件交渉、入社日の調整まで支援すると記載しています。
              よくある質問では、入社後の職場定着に向けたフォローアップも行うと案内しています。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">3. 転職サポート満足度96%以上（同社調べ）</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              公式サイトのトップページでは、同社のサポートで転職した人へのアンケート（2021年1月〜2025年12月、回答数999）で、転職サポート満足度が5年連続96%以上だったと公表しています。
              運営会社自身による調査で、設問や「満足」の定義は公開されていません。
            </p>
          </div>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">レックスアドバイザーズ求職者向けサイト</a>（トップページ・よくある質問、2026年12月28日確認）。上記は公式の案内であり、当サイトがサービスを利用して確かめた内容ではありません。
        </p>

        <h2>転職サポートの流れ</h2>
        <ol className="space-y-2 text-sm text-text-secondary list-decimal pl-5 mb-3">
          <li><strong>登録：</strong>求職者向けサイトの転職支援サービス登録フォームから申し込みます（公式サイトでは約2分と案内）。登録後3営業日以内に担当者から連絡があります。</li>
          <li><strong>コンサルタントとの打ち合わせ・求人紹介：</strong>専門のコンサルタントが個別に打ち合わせを行い、求人を紹介します。</li>
          <li><strong>履歴書・職務経歴書の作成：</strong>書き方やアピールポイントの助言を受けます。</li>
          <li><strong>選考（書類・面接）：</strong>応募手続きは同社が行い、日程調整と面接対策の支援があります。</li>
          <li><strong>内定・承諾：</strong>年収や働き方などの条件を確認します。</li>
          <li><strong>入社：</strong>円満退社に向けた助言と、入社までのフォローがあります。</li>
        </ol>
        {/* 2027-01-05 以降に外す */}
        <p className="text-sm text-text-secondary mb-3">
          <strong>年末年始の休業：</strong>運営会社は、2026年12月30日（水）から2027年1月3日（日）までを休業とし、1月4日（月）から通常営業を開始すると告知しています。
          この期間に登録した場合は、担当者からの連絡が通常の「3営業日以内」よりも遅くなる可能性があります（<a href={`${CORP_URL}article/3377143`} className="underline">年末年始休業のお知らせ</a>、2026年12月28日確認）。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={`${OFFICIAL_URL}merit/support/`} className="underline">レックスアドバイザーズ「転職サポートの流れ」</a>・<a href={`${OFFICIAL_URL}faq/`} className="underline">「転職Q&amp;A」</a>（2026年12月28日確認）。
        </p>

        <h2>登録前に確認しておきたい利用規約のポイント</h2>
        <p className="text-sm text-text-secondary mb-3">
          レックスアドバイザーズの「サービス利用規約」のうち、求職者に関わる主な定めを当サイトが整理しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b w-40">項目</th>
                <th className="text-left px-3 py-2 border-b">規約の内容（要約）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">登録の審査（第3条）</td><td className="px-3 py-2 border-b">申し込み後に所定の審査を行うことがあり、サービスの提供が不適切と判断した場合は申し込みを断ることがあります。</td></tr>
              <tr><td className="px-3 py-2 border-b">個人情報の削除（第4条）</td><td className="px-3 py-2 border-b">開示・訂正・削除は「個人情報相談窓口」に申し出ます。</td></tr>
              <tr><td className="px-3 py-2 border-b">連絡の方法（第5条）</td><td className="px-3 py-2 border-b">電子メール・郵便・電話・FAXなどによる連絡に、あらかじめ同意したものとして扱われます。</td></tr>
              <tr><td className="px-3 py-2 border-b">見送りの理由（第7条）</td><td className="px-3 py-2 border-b">求人との照合にあたっての検討基準や判断理由は伝えられないとしています。</td></tr>
              <tr><td className="px-3 py-2 border-b">サービスの終了（第9条）</td><td className="px-3 py-2 border-b">支援の開始通知から1か月を過ぎても連絡がない場合や、正当な理由なく連絡に返信しない場合などは、事前の通知なく提供を終了することがあります。</td></tr>
              <tr><td className="px-3 py-2 border-b">禁止事項（第10条）</td><td className="px-3 py-2 border-b">紹介を受けた求人企業に、同社の承諾なく直接連絡をとって選考を受けること、または入社することは禁止されています。</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={`${OFFICIAL_URL}riyokiyaku/`} className="underline">株式会社レックスアドバイザーズ「サービス利用規約」</a>（2026年12月28日確認）。要約は当サイトによるものです。正確な内容は規約の原文をご確認ください。
        </p>

        <h2 id="reviews">レックスアドバイザーズの口コミ・評判の確認状況</h2>
        <p className="text-sm text-text-secondary mb-3">
          当サイトでは、提供元や件数を確認できる投稿のみを対象にしています。2026年12月3日時点の確認状況は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">出典</th>
                <th className="text-left px-3 py-2 border-b">確認できた内容</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-3 py-2 border-b">Googleマップ「株式会社レックスアドバイザーズ」（東京都千代田区平河町）</td>
                <td className="px-3 py-2 border-b">評価1件（★1・2026年5月の投稿・本文なし）。件数が1件で本文もないため、傾向は判断できません。</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b">コエテコキャリア（口コミサイト）</td>
                <td className="px-3 py-2 border-b">レックスアドバイザーズのページは存在しますが、アクセス制限により当日は内容を確認できませんでした。</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b">公式サイト「転職サービス利用者の声」</td>
                <td className="px-3 py-2 border-b">会計業界の知識が豊富だった、相談しやすかったなどの声が掲載されています。運営会社が選んで掲載しているもので、第三者の評価ではありません。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>社員の口コミとの区別：</strong>OpenWorkなどの社員口コミサイトに掲載されているのは同社で働く社員の評価で、転職支援サービスの利用者の評価ではありません。本ページでは扱っていません。</li>
          <li><strong>評判を確かめる方法：</strong>第三者の口コミが少ないため、本ページの<a href="#placements" className="underline">就職実績</a>や職業紹介優良事業者の認定、面談時の提案内容をあわせてご判断ください。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：Googleマップ（Google Places APIで2026年12月3日に取得。住所は公式の会社情報と一致）、<a href={`${OFFICIAL_URL}merit/voice/`} className="underline">レックスアドバイザーズ「転職サービス利用者の声」</a>（2026年12月28日確認）。
        </p>

        <h2>レックスアドバイザーズが向いている人・他サービスと併用したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>公認会計士・税理士・税理士科目合格者で、監査法人・会計事務所・事業会社の求人を比べたい人</li>
              <li>経理・財務・内部監査・経営企画などの管理部門で転職したい人</li>
              <li>業務委託・非常勤など、正社員以外の働き方も検討している人</li>
              <li>転職するかどうかを決める前に、会計業界の求人動向を聞きたい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスとの併用を検討したい人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>税理士業界のハイクラス求人に絞りたい人 →<Link href="/review/zeicari/" className="text-teal underline">ゼイキャリ</Link>も比較対象になります</li>
              <li>士業・管理部門の公開求人を幅広く見たい人 →<Link href="/review/hupro/" className="text-teal underline">ヒュープロ</Link>や<Link href="/review/keiri-jobs/" className="text-teal underline">経理Jobs</Link>が候補です</li>
              <li>M&amp;A・PEファンド・FASなど金融寄りの職種を目指す人 →<Link href="/review/yamato-hc/" className="text-teal underline">ヤマトヒューマンキャピタル</Link>が候補です</li>
              <li>会計以外の職種も含めて求人数を重視する人 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>などの総合型が候補です</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          公認会計士の年収統計や転職先の傾向は<Link href="/knowledge/kouninkaikeishi-tenshoku/" className="text-teal underline">公認会計士の転職</Link>で解説しています。
        </p>

        <h2>レックスアドバイザーズ よくある質問</h2>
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
          レックスアドバイザーズは、2004年から人材紹介事業を行い、2006年から公認会計士・税理士・経理財務の分野に特化している転職エージェントです。
          厚生労働省に登録された令和7年度の就職者数は558人で、2026年2月には職業紹介優良事業者に認定されています。求職者の費用はかかりません。
          第三者の口コミは件数がまだ少ないため、面談で希望する地域・職種の求人があるかを確かめたうえで、他の会計特化型サービスと比べることをおすすめします。
        </p>
        <p className="text-sm text-text-secondary mb-8">
          公式サイト：<a href={OFFICIAL_URL} className="text-teal underline">レックスアドバイザーズ（career-adv.jp）</a>
          ご利用前に、公式サイトにて最新情報をご確認ください。
        </p>

        <FelmatCta slug="rex" heading="レックスアドバイザーズの公式サイトで非公開求人の紹介を申し込む" note="転職支援サービスの利用は無料です（求職者向けサイトの案内より）。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">レックスアドバイザーズを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/hupro/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ヒュープロの詳細
            </Link>
            <Link href="/review/keiri-jobs/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              経理Jobsの詳細
            </Link>
            <Link href="/knowledge/zeirishi-tenshoku-nansai/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              税理士の転職は何歳までか
            </Link>
            <Link href="/knowledge/keiri-nenshu-1000man/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              経理で年収1000万円は可能か
            </Link>
            <Link href="/review/zeicari/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ゼイキャリの詳細
            </Link>
            <Link href="/review/yamato-hc/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ヤマトヒューマンキャピタルの詳細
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
