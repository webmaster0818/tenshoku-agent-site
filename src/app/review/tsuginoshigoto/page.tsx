import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";

const TITLE = "ツギノシゴトの評判・口コミは？未経験ITエンジニア向けの転職支援を公式情報と厚労省データで確認【2026年12月】";

export const metadata: Metadata = {
  alternates: { canonical: "/review/tsuginoshigoto/" },
  title: TITLE,
  description:
    "ツギノシゴト【エンジニア】の評判を、運営会社の許可番号・厚労省に登録された就職者数・Googleマップの評価（5.0・13件）で確認しています。公式サイトの公開求人858件を職種・地域別に集計し、紹介の流れも整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "実務未経験・初学者向けのエンジニア転職支援「ツギノシゴト【エンジニア】」について、運営会社・許可番号・求人数・就職者数・口コミの傾向を整理しています。",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  datePublished: "2026-12-04",
  dateModified: "2026-12-29",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/tsuginoshigoto/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "ツギノシゴトとはどのようなサービスですか？",
    a: "株式会社ツギノテ（東京都中央区銀座、2020年2月設立）が運営する転職支援サービスです。公式サイトでは「3カ月以内に年収アップで転職を目指す20代・30代のための転職支援サービス」と案内しており、営業職・マーケター・外国籍の方向けなど、対象別に複数のコースがあります。本ページで扱う「ツギノシゴト【エンジニア】」は、実務未経験・初学者向けのエンジニア求人を紹介するコースです（2026年12月18日確認）。",
  },
  {
    q: "ツギノシゴトの利用に費用はかかりますか？",
    a: "求職者の費用はかかりません。公式サイトのサービス紹介ページに「登録から転職成功まで、提供するサービスの全てが無料で受けられます」と記載しています（2026年12月18日確認）。",
  },
  {
    q: "実務未経験でもエンジニアの求人を紹介してもらえますか？",
    a: "公式サイトのよくある質問では、エンジニア不足で実務未経験者を採用する企業が増えているため紹介できると説明しています。ただし、同じ回答で「やる気」と「技術の自己研磨」をしている方を推薦するとしており、学習の状況は確認されると考えられます。必ず求人を紹介されるとは記載されていません（2026年12月18日確認）。",
  },
  {
    q: "ツギノシゴトの口コミ・評判はどうですか？",
    a: "Googleマップの「株式会社ツギノテ」（東京都中央区銀座）の評価は5.0・13件です（2026年12月18日取得。12月4日と同じ値です）。口コミサイトのコエテコキャリアのツギノシゴトのページには、12月18日時点で評価点と口コミ件数が表示されていませんでした。12月4日にAPIで本文を取得できた5件はすべて★5で、担当者の物腰が柔らかく話しやすかった、不安な点をわかりやすく説明してくれたという内容が中心でした。ただし、件数が13件と少ないこと、運営会社は人材紹介以外の事業も行っており、本文には人材紹介以外の利用と読める投稿も含まれることに注意が必要です。",
  },
  {
    q: "ツギノシゴト【エンジニア】の求人数はどのくらいですか？",
    a: "公式サイトでは「厳選エンジニア求人数900件以上」と案内しています。希望する求人が自社のデータベースにない場合は、外部のエンジニア求人も含めて探すとしています（2026年12月18日確認）。求人数は変動するため、最新の件数は公式サイトでご確認ください。",
  },
  {
    q: "面談の方法と時間帯を教えてください。",
    a: "紹介の流れでは、エントリー後にオンラインで面談すると案内しています。サービス全体の案内では、電話面談にも対応し、平日21時まで、土日祝日も面談・相談ができると記載しています（2026年12月18日確認）。",
  },
  {
    q: "派遣社員やアルバイトの求人も紹介してもらえますか？",
    a: "公式サイトのよくある質問では「可能でございます。当社パートナー企業をご紹介します」と回答しています。正社員以外の雇用形態も相談の対象です（2026年12月18日確認）。",
  },
  {
    q: "登録してから連絡が来るまで何日くらいかかりますか？",
    a: "公式サイトの求人ページ用のよくある質問では、申し込みから2～7日程度で、サービス内容や面談日程について電話またはメールで連絡が届くと案内しています（2026年12月18日確認）。",
  },
  {
    q: "まだ転職するか決めていなくても登録できますか？",
    a: "登録できます。エンジニア向けページのよくある質問で、転職する気がまだ無い場合でも求人紹介の登録ができると回答しています（2026年12月18日確認）。",
  },
  {
    q: "ツギノシゴトの支援はいつまで受けられますか？",
    a: "利用規約の第4条では、サービス開始の通知から原則3か月間を上限としています。転職活動を続ける意向があり、合う求人が見込まれると運営会社が判断した場合は、延長されることがあります（2026年12月29日確認）。",
  },
  {
    q: "ツギノシゴトの利用を断られることはありますか？",
    a: "あります。利用規約の第2条に、経験・希望条件・求人の状況などによってサービスの提供を断ることがあり、理由を説明する義務は負わないと定められています（2026年12月29日確認）。",
  },
  {
    q: "転職回数が多くても応募できますか？",
    a: "公式サイトのよくある質問では、応募は可能で、年齢相応の転職回数であれば選考に影響しないと回答しています。年齢相応の回数の目安は示されていません（2026年12月18日確認）。",
  },
  {
    q: "公式サイトにはどのような求人が掲載されていますか？",
    a: "当サイトが2026年12月18日に公式サイトの公開求人858件をタイトルで集計したところ、「エンジニア」を含む求人は191件（約22%）で、うち「未経験」を含むものは63件でした。営業職や事務職など、エンジニア以外の求人も多く掲載されています。集計方法は本文の「公式サイトの公開求人858件の内訳」をご覧ください。",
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
  { year: "令和2年度", total: "0人", leave: "—" },
  { year: "令和3年度", total: "0人", leave: "—" },
  { year: "令和4年度", total: "0人", leave: "—" },
  { year: "令和5年度", total: "1人", leave: "0人" },
  { year: "令和6年度", total: "2人", leave: "0人" },
  { year: "令和7年度", total: "登録なし", leave: "登録なし" },
];

const jobs = [
  "フロントエンドエンジニア",
  "バックエンドエンジニア",
  "インフラエンジニア",
  "ネットワークエンジニア",
  "システム開発（モバイル系・汎用系）",
  "パッケージソフト開発",
  "ミドルウェア開発",
  "QAエンジニア・品質保証",
  "ネットワーク/サーバ監視・運用・保守・技術サポート",
  "社内情報システムエンジニア（社内SE）",
  "プロジェクトマネージャー／プロダクトマネージャー",
  "ITコンサルタント／プリセールス／データサイエンティスト",
];

const OFFICIAL_URL = "https://tsugijob.com/";
const LP_URL = "https://tsugijob.com/lp_engineer/";
const CORP_URL = "https://tsuginote.co.jp/services_solutions/job_engineer";

export default function TsuginoshigotoReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "ツギノシゴト" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ツギノシゴトの評判・口コミは？未経験ITエンジニア向けの転職支援を公式情報と厚労省データで確認
          </h1>
          <p className="text-xs text-text-muted mb-3">最終更新: 2026年12月29日（利用規約の確認結果を追加し、公開求人を再集計）／2026年12月18日（公式サイト・運営会社概要・エンジニア向けページ・公開求人の一覧、Googleマップ、コエテコキャリアを12月18日に確認。厚生労働省「人材サービス総合サイト」は12月4日に確認）</p>
          <p className="text-text-secondary leading-relaxed">
            ツギノシゴトは、株式会社ツギノテが運営する20代・30代向けの転職支援サービスです。このうち「ツギノシゴト【エンジニア】」は、実務未経験・初学者向けのエンジニア求人を紹介するコースです。
            本ページでは、運営会社・許可番号・求人数・対象職種・紹介の流れを公式サイトで確認し、厚生労働省に登録された就職者数とGoogleマップの評価をあわせて整理しています。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">ツギノシゴト【エンジニア】の概要</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>実務未経験・初学者向けのエンジニア求人を紹介しています</strong>。新卒・第二新卒や、派遣・アルバイトの相談にも対応すると案内しています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>エンジニア求人は900件以上と案内しています</strong>（2026年12月18日時点の公式サイトの表示）。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>公式サイトの公開求人858件のうち、タイトルに「エンジニア」を含む求人は191件（約22%）です</strong>（当サイトが2026年12月18日に集計）。営業職・事務職などの求人も掲載されています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>厚生労働省に登録された就職者数は、令和5年度1人・令和6年度2人です</strong>。令和7年度の欄は登録がありません。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>Googleマップの評価は5.0・13件です</strong>。件数が少なく、運営会社の他事業の利用者による投稿も含まれる可能性があります。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の費用はかかりません</strong>。公式サイトに「提供するサービスの全てが無料」と記載しています。</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "エンジニア求人数（公式表示）", value: "900件以上" },
            { label: "有料職業紹介の許可", value: "令和2年9月" },
            { label: "Googleマップ（12/18）", value: "5.0・13件" },
            { label: "求職者の費用", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="tsuginoshigoto" heading="ツギノシゴトの公式サイトで未経験向けエンジニア求人の紹介を申し込む" note="登録から転職成功まで、サービスはすべて無料です（公式サイト「転職支援サービス」より）。" />

        <h2>ツギノシゴトの基本データ【2026年12月18日確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">ツギノシゴト【エンジニア】（ツギノシゴトのエンジニア向けコース）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社</th><td className="px-3 py-2 border-b">株式会社ツギノテ（代表取締役社長 岩渕浩輔、資本金990万円）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">設立</th><td className="px-3 py-2 border-b">2020年2月6日</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">所在地</th><td className="px-3 py-2 border-b">東京都中央区銀座6-2-3 Daiwa銀座アネックス5F（公式サイトの運営会社ページ）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-312410（許可年月日 令和2年9月1日）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">事業内容</th><td className="px-3 py-2 border-b">DX支援事業／HR支援事業／CX事業</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">ツギノシゴトのコース</th><td className="px-3 py-2 border-b">公式サイトの「特集」に8コースを掲載：【逆転営業】【就職超特急】【エンジニア】【日本】【マーケター】【タクシー】（昼職チェンジ）【キャリア】</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">対象</th><td className="px-3 py-2 border-b">実務未経験・初学者、微経験の方。新卒・第二新卒にも対応</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求人数</th><td className="px-3 py-2 border-b">エンジニア求人900件以上（自社データベース外の求人も探すと案内）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">地域</th><td className="px-3 py-2 border-b">「日本全国、ご希望の求人を探します」と案内</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">面談の方法</th><td className="px-3 py-2 border-b">オンライン（サービス全体の案内では電話面談にも対応、平日21時まで・土日祝日も対応）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求職者の費用</th><td className="px-3 py-2 border-b">無料</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={`${OFFICIAL_URL}company`} className="underline">ツギノシゴト「運営会社」</a>・
          <a href={LP_URL} className="underline">「ツギノシゴト【エンジニア】」</a>・
          <a href={`${OFFICIAL_URL}about`} className="underline">「ツギノシゴトの特徴」</a>・
          <a href={`${OFFICIAL_URL}service`} className="underline">「転職支援サービス」</a>・
          <a href={`${OFFICIAL_URL}faq`} className="underline">「求人ページ掲載用FAQ」</a>（2026年12月18日確認）、
          <a href={CORP_URL} className="underline">株式会社ツギノテ「エンジニア職に転職したい方へ」</a>・
          許可年月日は厚生労働省「人材サービス総合サイト」（2026年12月4日確認）。
        </p>

        <h2 id="jobs">公式サイトの公開求人858件の内訳（2026年12月29日 当サイト集計）</h2>
        <p className="text-sm text-text-secondary mb-4">
          ツギノシゴトの公式サイトには、誰でも閲覧できる求人ページが掲載されています。当サイトでは、公式サイトで公開されている求人858件のタイトルを取得し、含まれる語で数えました（2026年12月18日に集計し、12月29日に同じ方法で取り直した結果も同じ件数でした）。
          公開求人はエンジニア向けコースだけでなく、ツギノシゴト全体の求人です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">集計の条件（求人タイトルに含まれる語）</th>
                <th className="text-right px-3 py-2 border-b">件数</th>
                <th className="text-right px-3 py-2 border-b">858件に占める割合</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">公開求人の合計（うち異なるタイトルは590種類）</td><td className="text-right px-3 py-2 border-b">858件</td><td className="text-right px-3 py-2 border-b">100%</td></tr>
              <tr><td className="px-3 py-2 border-b">「エンジニア」を含む</td><td className="text-right px-3 py-2 border-b">191件</td><td className="text-right px-3 py-2 border-b">約22%</td></tr>
              <tr><td className="px-3 py-2 border-b">　うち「未経験」も含む</td><td className="text-right px-3 py-2 border-b">63件</td><td className="text-right px-3 py-2 border-b">約7%</td></tr>
              <tr><td className="px-3 py-2 border-b">　うち「経験者」も含む</td><td className="text-right px-3 py-2 border-b">17件</td><td className="text-right px-3 py-2 border-b">約2%</td></tr>
              <tr><td className="px-3 py-2 border-b">「未経験」を含む（職種を問わず）</td><td className="text-right px-3 py-2 border-b">170件</td><td className="text-right px-3 py-2 border-b">約20%</td></tr>
              <tr><td className="px-3 py-2 border-b">「営業」を含む</td><td className="text-right px-3 py-2 border-b">105件</td><td className="text-right px-3 py-2 border-b">約12%</td></tr>
              <tr><td className="px-3 py-2 border-b">「事務」を含む</td><td className="text-right px-3 py-2 border-b">21件</td><td className="text-right px-3 py-2 border-b">約2%</td></tr>
              <tr><td className="px-3 py-2 border-b">「東京」を含む</td><td className="text-right px-3 py-2 border-b">170件</td><td className="text-right px-3 py-2 border-b">約20%</td></tr>
              <tr><td className="px-3 py-2 border-b">「大阪」を含む</td><td className="text-right px-3 py-2 border-b">62件</td><td className="text-right px-3 py-2 border-b">約7%</td></tr>
              <tr><td className="px-3 py-2 border-b">「リモート」を含む</td><td className="text-right px-3 py-2 border-b">16件</td><td className="text-right px-3 py-2 border-b">約2%</td></tr>
              <tr><td className="px-3 py-2 border-b">「名古屋」「札幌」「福岡」を含む</td><td className="text-right px-3 py-2 border-b">各10件・8件・8件</td><td className="text-right px-3 py-2 border-b">各1%前後</td></tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-4">
          <li><strong>エンジニア求人の割合：</strong>公開求人のうち、タイトルに「エンジニア」を含むものは約2割でした。エンジニア向けページの「900件以上」は提携先の求人を含む案内で、公開されている求人ページの件数とは一致しません。</li>
          <li><strong>公式の「常時5,000件超」との差：</strong>トップページでは常時5,000件を超える求人を用意していると案内しています。公開求人は858件のため、残りは非公開の求人や提携先の求人と考えられますが、当サイトでは内訳を確認できていません。なお、求人一覧のページには「1,000求人以上の非公開求人」とあり、公式サイト内でも求人数の表記は一致していません。</li>
          <li><strong>勤務地：</strong>タイトルに勤務地を書いた求人では東京が最も多く、次いで大阪でした。勤務地をタイトルに書いていない求人も多いため、地域別の件数はおおよその傾向です。</li>
          <li><strong>掲載時期：</strong>858件のうち619件は2026年7月、154件は8月に掲載されたもので、12月に掲載されたものは51件でした。タイトルに「2026年1月～4月入社」や「2024年６月14日更新」のように過ぎた時期が残っている求人もあります。掲載中でも募集を終えている場合があるため、応募前に面談で確認することをおすすめします。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          集計方法：公式サイト（tsugijob.com）の求人情報858件のタイトル・掲載日を2026年12月18日と12月29日に取得し、当サイトが語の有無で数えました。「エンジニア」には機械設計の技術職や、エンジニア採用の人事職のタイトルも少数含まれます。同じタイトルの求人が複数掲載されている場合は、それぞれ1件として数えています。
          出典：<a href={OFFICIAL_URL} className="underline">ツギノシゴト 公式サイト（トップページ・求人一覧）</a>・<a href={LP_URL} className="underline">「ツギノシゴト【エンジニア】」</a>（2026年12月18日確認）。
        </p>

        <h2 id="placements">ツギノシゴトの就職実績（厚生労働省の登録情報）</h2>
        <p className="text-sm text-text-secondary mb-4">
          有料職業紹介事業者は、紹介によって就職した人数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省「人材サービス総合サイト」に毎年登録しています。
          株式会社ツギノテ（許可番号13-ユ-312410）の登録内容は次のとおりです。登録されている事業所は1か所です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">情報登録年度</th>
                <th className="text-right px-3 py-2 border-b">就職者数</th>
                <th className="text-right px-3 py-2 border-b">6か月以内の離職者（無期雇用）</th>
              </tr>
            </thead>
            <tbody>
              {placements.map((p) => (
                <tr key={p.year}>
                  <td className="px-3 py-2 border-b">{p.year}</td>
                  <td className="text-right px-3 py-2 border-b">{p.total}</td>
                  <td className="text-right px-3 py-2 border-b">{p.leave}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-4">
          <li><strong>就職者数の規模：</strong>登録上の就職者数は令和5年度1人・令和6年度2人で、令和7年度の欄は登録がありません。公式サイトの「求人900件以上」と比べると、紹介による就職の実績はまだ少ない段階です。</li>
          <li><strong>所在地の表記：</strong>登録上の事業所所在地は東京都江戸川区で、公式サイトの運営会社ページにある銀座の所在地とは異なります。登録情報の更新時期によるものと考えられますが、当サイトでは理由を確認できていません。</li>
          <li><strong>数値の範囲：</strong>この数値は株式会社ツギノテの職業紹介事業全体の登録内容で、エンジニア向けコースだけの値ではありません。当サイトでは、登録内容の正確性を独自に検証することはできません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：厚生労働省「人材サービス総合サイト」職業紹介事業詳細（株式会社ツギノテ・13-ユ-312410）（令和8年11月1日現在の掲載情報を2026年12月4日に確認）。
        </p>

        <h2>ツギノシゴト【エンジニア】の特徴（公式サイトの記載）</h2>
        <div className="space-y-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">1. 実務未経験・初学者向けの求人に絞っている</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              エンジニア向けページでは「実務未経験・初学者向け求人紹介サービス」と案内しています。よくある質問では、実務未経験でも「やる気」と「技術の自己研磨」をしている方を推薦するとしています。
              実務経験のあるエンジニアが年収や技術領域を上げるための転職とは、想定している利用者が異なります。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">2. 紹介できる職種の例を公開している</h3>
            <p className="text-sm text-text-secondary leading-relaxed mb-2">公式サイトでは、紹介する職種の例として次の職種を挙げています。</p>
            <ul className="grid sm:grid-cols-2 gap-1 text-sm text-text-secondary list-disc pl-5">
              {jobs.map((j) => (
                <li key={j}>{j}</li>
              ))}
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">3. 「3か月以内の内定」と「年収アップ」を掲げている</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              ツギノシゴト全体の案内では「3か月以内の内定獲得」と「年収アップ」の2つを目標に掲げ、常時5,000件を超える求人を用意していると記載しています。
              一方、同じ公式サイトの転職スケジュールの案内では「転職にかかる時間が平均的に3～6カ月」とし、実際の期間は状況によって大きく異なると記載しています。3か月以内の内定は目標であり、保証ではない点にご注意ください。
            </p>
          </div>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={LP_URL} className="underline">ツギノシゴト「ツギノシゴト【エンジニア】」</a>・<a href={OFFICIAL_URL} className="underline">公式サイト（トップページ）</a>・<a href={`${OFFICIAL_URL}service`} className="underline">「転職支援サービス」</a>（2026年12月18日確認）。上記は公式の案内であり、当サイトがサービスを利用して確かめた内容ではありません。
        </p>

        <h2>登録から入社までの流れ</h2>
        <ol className="space-y-2 text-sm text-text-secondary list-decimal pl-5 mb-3">
          <li><strong>エントリー：</strong>公式サイトのフォームまたはLINEから登録します。</li>
          <li><strong>面談：</strong>オンラインで面談し、経験や求人への希望を伝えます。</li>
          <li><strong>マッチング：</strong>登録した連絡先におすすめの求人が届き、希望する求人に応募します。</li>
          <li><strong>選考：</strong>応募した企業へ推薦され、面接の日程は運営会社が設定します。</li>
          <li><strong>就業：</strong>内定後、入社手続きを経て就業を開始します。</li>
        </ol>
        <p className="text-sm text-text-secondary mb-3">
          サービス紹介ページでは、在職中の場合の目安として、面談と転職目的の整理に1週間〜1か月、書類作成に1週間〜1か月、面接に1週間〜2か月、内定・退職手続きに1〜3か月を挙げています。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={LP_URL} className="underline">ツギノシゴト「ツギノシゴト【エンジニア】」ご紹介の流れ</a>・<a href={`${OFFICIAL_URL}service`} className="underline">「転職支援サービス」目安の転職スケジュール</a>（2026年12月18日確認）。
        </p>

        <h2 id="reviews">ツギノシゴトの口コミ・評判（Googleマップ）</h2>
        <p className="text-sm text-text-secondary mb-3">
          当サイトでは、提供元や評価の件数を確認できる投稿のみを対象にしています。2026年12月18日時点で件数を確認できたのは、Googleマップの評価です（本文は12月4日に取得した内容を要約しています）。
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
                <td className="px-3 py-2 border-b">Googleマップ「株式会社ツギノテ」（東京都中央区銀座）</td>
                <td className="px-3 py-2 border-b">5.0・13件（12月18日取得。12月4日と同じ値。12月4日にAPIで本文を取得できた5件：すべて★5、2022年8月〜2026年8月の投稿）</td>
                <td className="px-3 py-2 border-b">
                  キャリアアドバイザーの物腰が柔らかく、職務以外の話も交えて話しやすかった、不安に思っていたことをわかりやすく説明してくれた、話がまとまらないときも嫌な顔をせず聞いてくれた、面談の対応が丁寧だった、という内容です。
                  2022年8月の1件は、マニュアルの作成を依頼したという内容で、人材紹介ではなく運営会社の他の事業の利用者による投稿と読めます。
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b">コエテコキャリア（口コミサイト）</td>
                <td className="px-3 py-2 border-b">評価点・件数の表示なし（12月18日確認）</td>
                <td className="px-3 py-2 border-b">ツギノシゴトのページには、サービスの概要・対応職種・よくある質問が掲載されていますが、利用者の評価点と口コミの件数は表示されていませんでした。同サイトは、登録・面談後に口コミを投稿するとAmazonギフトカードを受け取れるキャンペーンを案内しています。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>件数の少なさ：</strong>評価は13件で、エンジニア向けコースの利用者に限った評価ではありません。評価が5.0であることだけで判断せず、面談で紹介できる求人の内容を確かめることをおすすめします。</li>
          <li><strong>低い評価：</strong>本文を取得できた5件に低い評価の投稿は含まれていませんでした。13件すべての内訳は確認できていません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：Googleマップ「株式会社ツギノテ」（Google Places APIで2026年12月4日・12月18日に取得。住所は公式サイトの運営会社ページと一致）、コエテコキャリア「ツギノシゴトの評判・口コミ」（https://coeteco.jp/career/job_change/tsugijob、2026年12月18日確認）。要約は当サイトによるもので、投稿者や担当者の個人名は掲載していません。
        </p>

        <h2 id="terms">ツギノシゴトの利用規約で確認しておきたい点</h2>
        <p className="text-sm text-text-secondary mb-4">ツギノシゴトの利用規約（2025年3月26日制定・施行）から、登録する方に関わる定めを整理しました。支援の期間に上限がある点と、内定を受けた後の辞退に関する定めは、申し込む前に確認することをおすすめします。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">確認したい点</th><th className="bg-gray-50 text-left px-3 py-2 border-b">利用規約の定め（要旨）</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">支援を受けられる期間</td><td className="px-3 py-2 border-b">サービス開始の通知から原則3か月間が上限です。転職活動を続ける意向があり、合う求人が見込まれると運営会社が判断した場合は延長されることがあります（第4条）</td></tr>
              <tr><td className="px-3 py-2 border-b">利用を断られる場合</td><td className="px-3 py-2 border-b">経験や希望条件、求人の状況によって、提供を断られることがあります。理由の説明は義務づけられていません（第2条）</td></tr>
              <tr><td className="px-3 py-2 border-b">面談・面接の欠席と内定後の辞退</td><td className="px-3 py-2 border-b">正当な理由なく、連絡をせずに面談や面接を欠席すること、内定を承諾した後に辞退することは、禁止事項に含まれます（第7条・第8条）</td></tr>
              <tr><td className="px-3 py-2 border-b">紹介された企業への直接応募</td><td className="px-3 py-2 border-b">運営会社の承諾なく、紹介された企業に直接連絡して選考を受けることや入社することはできません（第7条）</td></tr>
              <tr><td className="px-3 py-2 border-b">返信が途絶えた場合</td><td className="px-3 py-2 border-b">正当な理由なく相当期間返信がない場合、サービスが停止または終了されることがあります（第8条）</td></tr>
              <tr><td className="px-3 py-2 border-b">労働条件</td><td className="px-3 py-2 border-b">労働条件は求人企業に直接確認したうえで雇用契約を結ぶ必要があります。運営会社から伝えられた条件は、最終的な内容を保証するものではありません（第6条）</td></tr>
              <tr><td className="px-3 py-2 border-b">退会の手続き</td><td className="px-3 py-2 border-b">規約に退会の手順は記載されていません。やめる場合は、担当者またはお問い合わせフォームに連絡してください</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-4"><strong>当サイトの見方：</strong>公式サイトは転職にかかる期間を平均3〜6か月と案内しており、支援の上限である3か月を超える可能性があります。活動が長引きそうな場合は、最初の面談で延長の条件を確認し、他のエージェントにも登録しておくと安心です。内定は、労働条件を書面で確認してから承諾してください。</p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={`${OFFICIAL_URL}terms-2`} className="underline">「ツギノシゴト」転職支援サービス利用規約</a>・<a href={`${OFFICIAL_URL}service`} className="underline">「転職支援サービス」</a>（2026年12月29日確認）。条文の要旨を当サイトがまとめたもので、正確な内容は規約の本文をご確認ください。
        </p>

        <h2 id="caution">ツギノシゴトを利用する前に確認したい点</h2>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-4">
          <li><strong>紹介による就職の実績は少ない段階です：</strong>厚生労働省に登録された就職者数は令和5年度1人・令和6年度2人です（運営会社全体の値・2026年12月4日確認）。</li>
          <li><strong>公開求人はエンジニア以外も多く含みます：</strong>公開求人858件のうち、タイトルに「エンジニア」を含むものは約22%でした。エンジニア職を希望する場合は、面談で紹介可能なエンジニア求人の件数と内容を確認することをおすすめします。</li>
          <li><strong>3か月以内の内定は目標です：</strong>公式サイトは「3か月以内の内定獲得」を掲げる一方で、転職にかかる期間は平均的に3～6か月と案内しています。</li>
          <li><strong>口コミの件数が少ないです：</strong>Googleマップの評価は13件で、コエテコキャリアには評価点・件数の表示がありませんでした（2026年12月18日確認）。</li>
          <li><strong>最初の連絡までの日数：</strong>申し込みから2～7日程度で電話またはメールの連絡が届くと案内しています。登録した当日に面談が始まるわけではない点にご注意ください。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">ツギノシゴト 公式サイト</a>・<a href={`${OFFICIAL_URL}about`} className="underline">「ツギノシゴトとは」</a>・<a href={`${OFFICIAL_URL}service`} className="underline">「転職支援サービス」</a>・<a href={`${OFFICIAL_URL}faq`} className="underline">「求人ページ掲載用FAQ」</a>（2026年12月18日確認）、厚生労働省「人材サービス総合サイト」（2026年12月4日確認）。
        </p>

        <h2>ツギノシゴトが向いている人・他サービスと併用したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>独学やスクールで学習を始めており、実務未経験からエンジニア職に就きたい人</li>
              <li>実務経験が浅く（公式サイトの表現では「微経験」）、挑戦できる環境に移りたい人</li>
              <li>初めての転職で、平日夜や土日に面談を受けたい人</li>
              <li>エンジニア職以外の職種もあわせて相談したい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスとの併用を検討したい人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>紹介実績の多い事業者の求人も比べたい人 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>や<Link href="/review/doda/" className="text-teal underline">doda</Link>が候補です</li>
              <li>既卒・フリーター・第二新卒としての就職を考えている人 →<Link href="/review/uzuz/" className="text-teal underline">UZUZ</Link>や<Link href="/review/mynavi-job20s/" className="text-teal underline">マイナビジョブ20&apos;s</Link>も比較対象になります</li>
              <li>IT・Web業界に絞って求人を比べたい人 →<Link href="/review/unison-career/" className="text-teal underline">ユニゾンキャリア</Link>や<Link href="/review/geekly/" className="text-teal underline">ギークリー</Link>が候補です</li>
              <li>学習から始めたい人 →<Link href="/review/techcamp/" className="text-teal underline">テックキャンプ</Link>の料金と就職者数、<Link href="/review/samurai-engineer/" className="text-teal underline">侍エンジニア</Link>の料金と返金条件を確認できます</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          ITエンジニアの職種や転職市場は<Link href="/industry/it-engineer/" className="text-teal underline">ITエンジニアの転職</Link>で解説しています。
        </p>

        <h2>ツギノシゴト よくある質問</h2>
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
          ツギノシゴト【エンジニア】は、2020年設立の株式会社ツギノテが運営する、実務未経験・初学者向けのエンジニア転職支援です。
          公式サイトではエンジニア求人900件以上、平日21時まで・土日祝日の面談対応を案内しています。一方、厚生労働省に登録された就職者数は令和5年度1人・令和6年度2人で、紹介実績はまだ少ない段階です。公式サイトの公開求人858件のうち、タイトルに「エンジニア」を含む求人は191件でした（2026年12月18日 当サイト集計）。
          Googleマップの評価は5.0・13件で、件数が少なく他事業の投稿も含まれるため、面談で紹介可能な求人を確かめたうえで、実績の多い総合型エージェントと併用することをおすすめします。
        </p>
        <p className="text-sm text-text-secondary mb-8">
          公式サイト：<a href={OFFICIAL_URL} className="text-teal underline">ツギノシゴト（tsugijob.com）</a>
          ご利用前に、公式サイトにて最新情報をご確認ください。
        </p>

        <FelmatCta slug="tsuginoshigoto" heading="ツギノシゴトの公式サイトで未経験向けエンジニア求人の紹介を申し込む" note="登録から転職成功まで、サービスはすべて無料です（公式サイト「転職支援サービス」より）。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">ツギノシゴトを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/industry/it-engineer/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ITエンジニアの転職
            </Link>
            <Link href="/review/uzuz/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              UZUZの詳細
            </Link>
            <Link href="/review/unison-career/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ユニゾンキャリアの詳細
            </Link>
            <Link href="/review/rework/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              Re:WORKエージェントの詳細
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
