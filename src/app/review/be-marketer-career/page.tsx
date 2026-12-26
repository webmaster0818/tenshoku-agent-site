import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";

const TITLE = "Be Marketer Career（ビーマーケターキャリア）の評判・口コミは？特徴・料金・対応職種を公式情報で確認【2026年11月】";

export const metadata: Metadata = {
  alternates: { canonical: "/review/be-marketer-career/" },
  title: TITLE,
  description:
    "Be Marketer Career（ビーマーケターキャリア）は、リフリード株式会社が2026年10月に開始したマーケティング職専門の転職エージェントです。運営会社・許可番号・費用・対応職種と、公式の求人例10件の年収・勤務地、口コミ・評判の確認状況を整理しています（2026年11月27日確認）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "マーケター専門の転職エージェントBe Marketer Careerについて、運営会社・許可番号・費用・求人例を公式情報と厚生労働省の登録情報で整理しています。",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  dateModified: "2026-12-27",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/be-marketer-career/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "Be Marketer Career（ビーマーケターキャリア）とはどのようなサービスですか？",
    a: "マーケティング職に特化した転職エージェント（有料職業紹介）です。リフリード株式会社が、マーケター育成スクール「Be Marketer School」、副業・フリーランス向けの案件紹介「Be Marketer Works」に続くBe Marketerブランドの3つ目のサービスとして、2026年10月6日に提供を開始しました（運営会社の2026年10月7日の発表、2026年11月27日確認）。",
  },
  {
    q: "Be Marketer Careerの利用に費用はかかりますか？",
    a: "求職者の費用はかかりません。公式サイトでは「求職者の方は、会員登録から入社まですべて無料です」と案内しています（2026年11月27日確認）。",
  },
  {
    q: "Be Marketer Careerはどの会社が運営していますか？",
    a: "リフリード株式会社（東京都渋谷区千駄ヶ谷5-16-5 DOUBLE COURT 1B、代表取締役 田村 貴弘氏、2019年4月4日設立）が運営しています。有料職業紹介事業の許可番号は13-ユ-320110で、厚生労働省「人材サービス総合サイト」では許可年月日が令和8年（2026年）10月1日と登録されています（2026年11月27日確認）。",
  },
  {
    q: "どのような職種の求人を扱っていますか？",
    a: "公式サイトと運営会社の発表では、広告運用、SEO、SNS運用、Webディレクターなど、マーケティング職の求人を職種ごとに整理して紹介すると案内しています。登録時の質問では、広告運用、SEO・コンテンツ、SNS・インフルエンサー、CRM・MA・データ分析、マーケティング企画・ブランド、EC・D2Cなどの職種区分が用意されています。求人は事業会社と広告代理店の両方を扱っています（2026年11月27日確認）。",
  },
  {
    q: "求人数はどのくらいですか？",
    a: "公式サイトでは、事業会社・広告代理店のマーケティング職の求人票を1,800件保有している（2026年10月現在）と表記しています。これは運営会社の自社表記で、当サイトでは第三者の資料で件数を確かめることはできていません。",
  },
  {
    q: "マーケティング職が未経験でも登録できますか？",
    a: "公式サイトのよくある質問では、マーケティング未経験でも利用でき、未経験OKの求人もあると案内しています。2026年12月27日時点で公式の求人一覧に公開されている555件のうち、職種未経験OKとされている求人は201件でした（当サイト集計）。一方で、経験によっては紹介できる求人が限られる場合があり、合う求人がないときはその旨を伝えるとしています。公式のランディングページに掲載されている求人例10件では、応募条件に業界・職種不問と記載された求人は1件でした（2026年12月27日確認）。",
  },
  {
    q: "厚生労働省に登録された就職実績はありますか？",
    a: "2026年11月27日時点で、厚生労働省「人材サービス総合サイト」のリフリード株式会社の就職者数・離職者数の欄は、令和2年度から令和7年度まですべて「-」で、数値は登録されていません。許可を受けたのが2026年10月1日のため、実績が登録される前の段階です。",
  },
  {
    q: "登録から内定までどのくらいかかりますか？",
    a: "公式サイトでは、登録から内定までの目安を1〜3か月としています。利用者は在職中の方が大半で、ペースは希望に合わせると案内しています（2026年11月27日確認）。",
  },
  {
    q: "Be Marketer Careerの口コミ・評判はありますか？",
    a: "2026年11月27日時点で、Be Marketer Careerの利用者による口コミは確認できませんでした。サービス開始が2026年10月6日と日が浅く、厚生労働省「人材サービス総合サイト」の就職者数もまだ登録されていません。同じ運営会社のスクール「Be Marketer」はITreviewに掲載されていますが、評価対象のレビューは0件で、転職支援の評価でもありません。現時点では、公式の求人例や許可番号などの確認できる情報と、面談での説明をもとに判断することをおすすめします。2026年12月14日に再検索した際も、転職支援の利用者による投稿は見つかりませんでした。公式サイトには「相談した方の声」が3件掲載されていますが、運営会社が掲載した事例で、第三者の口コミではありません。",
  },
  {
    q: "面談はどのような形式ですか？",
    a: "公式サイトのよくある質問では、求人の紹介を受けるには経験と希望を伺う面談（60分・オンライン）が必要で、平日夜・土曜も可能と案内しています。会員登録後は、担当者から面談の案内が届きます。条件に合う求人がない場合は、その旨を伝えるとしています（2026年12月14日確認）。",
  },
  {
    q: "登録後、どのくらいで連絡が来ますか？電話はかかってきますか？",
    a: "公式サイトのよくある質問では、登録したメールアドレスに翌営業日までに初回面談の案内を送り、必要に応じて電話をする場合もあると案内しています。履歴書と職務経歴書は面談までに用意すると支援が円滑に進みますが、用意がない場合は面談で一緒に作成できるとしています（2026年12月27日確認）。",
  },
  {
    q: "スクール「Be Marketer School」の受講者でなくても利用できますか？",
    a: "Be Marketer Careerは、同じ運営会社のスクール（Be Marketer School）とは別のサービスです。Careerの公式サイトのよくある質問と登録画面には、スクールの受講を利用の条件とする記載は見当たりませんでした。スクールの公式ページでは、卒業後の進み方の一つとしてCareerへの相談を案内しています。Web上の「Be Marketer」の口コミ・評判の多くはスクールについてのもので、転職支援の評価ではない点にご注意ください（2026年12月27日確認）。",
  },
  {
    q: "公式サイトに載っている求人がすべてですか？",
    a: "いいえ。公式サイトのよくある質問では、サイトに公開しているのは一部の求人で、そのほかの求人は会員登録と面談のあとに経験や希望に合わせて紹介すると案内しています。「募集終了」と表示された求人は年収や条件の参考として残しているもので、応募はできないとしています（2026年12月27日確認）。",
  },
  {
    q: "地方在住やリモート勤務を希望していても利用できますか？",
    a: "公式サイトのよくある質問では、首都圏近郊の求人が最も多いものの、日本全国の求人があり、地方での就職と地方から首都圏への就職の両方が可能と案内しています。リモート可の求人もありますが、すべての求人がリモート可ではないと記載されています。公式の求人一覧で公開中の555件のうち、勤務地に東京都を含む求人は464件、東京都を含まない求人は91件でした（2026年12月27日確認・当サイト集計）。",
  },
  {
    q: "在職中の会社に知られずに利用できますか？",
    a: "公式サイトのよくある質問では、本人の同意なくBe Marketer Careerを利用していることを開示することはなく、許可なく在籍中の企業を含む全ての求人企業へ経歴や個人情報を渡すことはないと案内しています（2026年12月14日確認）。",
  },
  {
    q: "退会や求人の配信停止はできますか？",
    a: "公式サイトのよくある質問では、いつでも退会・配信停止ができ、メールやチャットツールで連絡するよう案内しています。他の転職エージェントとの併用も問題ないとしています（2026年12月14日確認）。",
  },
];

// 公式 /career「相談した方の声」3件（2026-12-14確認）
const voices = [
  { profile: "27歳・IT会社（情シス、採用支援）", result: "IT系事業会社 HRマーケティング・採用支援担当", point: "経験と興味を整理し、採用とマーケティングの両面から企業を支援する仕事を目指すようになった" },
  { profile: "30歳・営業会社（テレアポ、インサイドセールス）", result: "人材系テック企業 マーケティング・営業担当", point: "営業経験と幅広い対応力を強みとして言語化してもらった" },
  { profile: "30代・BtoB SaaSのマーケティング", result: "フリーランスマーケター（Be Marketer Worksで業務委託）", point: "職種を変えてきた経歴を整理し、業務委託の仕事につながった（転職ではなく業務委託の事例）" },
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

// 公式 /career に掲載の求人例10件（2026-11-27確認）。年収は万円
const jobs = [
  { type: "事業会社", company: "化粧品・美容機器メーカー（EC）", role: "ECモール運営・企画・販促", min: 460, max: 550, holidays: 124 },
  { type: "支援会社", company: "マーケティング支援会社（2025年上場）", role: "デジタルマーケター・CRM・コンサルタント", min: 450, max: 600, holidays: 125 },
  { type: "事業会社", company: "不動産・投資関連企業", role: "Webマーケター（広告運用・分析・企画）", min: 600, max: 750, holidays: 126 },
  { type: "支援会社", company: "上場デジタルマーケティング支援会社", role: "デジタルマーケティングコンサルタント", min: 600, max: 800, holidays: 125 },
  { type: "事業会社", company: "リユース×ITプラットフォーム企業（名証ネクスト上場）", role: "SEOマーケター・責任者候補", min: 600, max: 900, holidays: 127 },
  { type: "事業会社", company: "リユース×ITプラットフォーム企業（名証ネクスト上場）", role: "マーケティング部長候補", min: 600, max: 900, holidays: 127 },
  { type: "事業会社", company: "予約システムSaaS企業", role: "マーケティング（リーダー候補）", min: 650, max: 1050, holidays: 125 },
  { type: "事業会社", company: "IT・エンタメ企業（東証グロース上場）", role: "SNSマーケティング責任者", min: 750, max: 800, holidays: 125 },
  { type: "事業会社", company: "不動産投資サービス企業（IPO準備中）", role: "Webマーケター／広告チームリーダー候補", min: 800, max: 1200, holidays: 122 },
  { type: "事業会社", company: "店舗向けSaaS企業", role: "マーケティング専任1人目", min: 630, max: 1022, holidays: 126 },
];
const median = (arr: number[]) => {
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const jigyoCount = jobs.filter((j) => j.type === "事業会社").length;
const shienCount = jobs.length - jigyoCount;
const minMedian = median(jobs.map((j) => j.min));
const maxMedian = median(jobs.map((j) => j.max));
const minLow = Math.min(...jobs.map((j) => j.min));
const maxHigh = Math.max(...jobs.map((j) => j.max));

const MHLW_URL =
  "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB102030.do?screenId=GICB102030&action=detail&detkey_Detail=13-%E3%83%A6-320110%2C1+++++";
const OFFICIAL_URL = "https://be-marketer.com/career";
const LP_URL = "https://be-marketer.com/career/002aa";
const FAQ_URL = "https://be-marketer.com/career/faq";
const JOBS_URL = "https://be-marketer.com/career/jobs";
const SCOPE_URL = "https://be-marketer.com/career/scope";
const NEWS_URL =
  "https://lifreed.com/%E3%83%9E%E3%83%BC%E3%82%B1%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%E8%81%B7%E7%89%B9%E5%8C%96%E3%81%AE%E8%BB%A2%E8%81%B7%E3%82%A8%E3%83%BC%E3%82%B8%E3%82%A7%E3%83%B3%E3%83%88%E3%82%B5%E3%83%BC%E3%83%93";

export default function BeMarketerCareerReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "Be Marketer Career" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            Be Marketer Career（ビーマーケターキャリア）の評判・口コミは？特徴・料金・対応職種を公式情報で確認【2026年11月】
          </h1>
          <p className="text-xs text-text-muted mb-3">最終更新: 2026年12月27日（公式の求人一覧・よくある質問・取扱職種の範囲等を12月27日に確認。運営会社の会社概要と発表・厚生労働省「人材サービス総合サイト」は11月27日に確認）</p>
          <p className="text-text-secondary leading-relaxed">
            Be Marketer Career（ビーマーケターキャリア）は、東京都渋谷区のリフリード株式会社が運営するマーケティング職専門の転職エージェントです。
            2026年10月にサービスを開始しました。
            本ページでは、運営会社・許可番号・求職者の費用・対応職種を公式サイトで確認し、公式の求人一覧で公開中の求人555件（2026年12月27日確認）の勤務地・年収・働き方を当サイトで集計しています。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">Be Marketer Careerの概要</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>マーケティング職に特化した転職エージェントです</strong>。事業会社と広告代理店の両方の求人を扱っています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>2026年10月6日に開始した新しいサービスです</strong>。有料職業紹介事業の許可（13-ユ-320110）は2026年10月1日付けです。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>運営会社は、マーケター向けのスクールと副業・フリーランスの案件紹介も運営しています</strong>。転職支援はその3つ目のサービスです。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>公式の求人一覧で555件（268社）が公開されています</strong>。勤務地に東京都を含む求人が464件で、年収の下限の中央値は450万円、上限の中央値は700万円でした（2026年12月27日確認・当サイト集計）。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の費用はかかりません</strong>。会員登録から入社まで無料と公式サイトに記載されています。</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "対象職種", value: "マーケ職" },
            { label: "サービス開始", value: "2026年10月" },
            { label: "内定までの目安（公式）", value: "1〜3か月" },
            { label: "求職者の費用", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="be-marketer-career" heading="Be Marketer Careerの公式サイトで無料登録する" note="会員登録から入社まで無料です（公式サイトより）。" />

        <h2>Be Marketer Careerの基本データ【2026年11月27日確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">Be Marketer Career（ビーマーケターキャリア）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社</th><td className="px-3 py-2 border-b">リフリード株式会社（Lifreed, Inc.）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">代表者</th><td className="px-3 py-2 border-b">代表取締役 田村 貴弘</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">設立</th><td className="px-3 py-2 border-b">2019年4月4日</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">所在地</th><td className="px-3 py-2 border-b">〒151-0051 東京都渋谷区千駄ヶ谷5-16-5 DOUBLE COURT 1B</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-320110（許可年月日 令和8年10月1日）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">取扱職種・地域</th><td className="px-3 py-2 border-b">全職種／国内（法令上の取扱範囲）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">サービス開始日</th><td className="px-3 py-2 border-b">2026年10月6日</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">公式が案内する対象職種</th><td className="px-3 py-2 border-b">広告運用／SEO・コンテンツ／SNS／CRM・MA・データ分析／マーケティング企画・ブランド／EC・D2C／Webディレクター など。CMO・マネージャー・責任者候補の求人や、マーケティング企業のクリエイター・営業職（インサイドセールス・カスタマーサクセスなど）の求人もあると案内（2026年12月27日確認）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求人の種類</th><td className="px-3 py-2 border-b">事業会社（インハウス）と広告代理店・マーケティング支援会社</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求人数（公式表記）</th><td className="px-3 py-2 border-b">マーケティング職の求人票 1,800件（2026年10月現在、自社表記）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求職者の費用</th><td className="px-3 py-2 border-b">無料（会員登録から入社まで）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">問い合わせ先</th><td className="px-3 py-2 border-b">03-4455-4758</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">Be Marketer Career 公式サイト</a>・
          <a href="https://be-marketer.com/law" className="underline">Be Marketer「特定商取引法に基づく表記」</a>・
          <a href="https://lifreed.com/company" className="underline">リフリード株式会社「会社概要」</a>・
          <a href={NEWS_URL} className="underline">同社のお知らせ（2026年10月7日）</a>、
          許可年月日・取扱範囲は<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」</a>。いずれも2026年11月27日確認。
        </p>

        <h2>公式サイトの求人例10件の集計（当サイト調べ）</h2>
        <p className="text-sm text-text-secondary mb-3">
          公式のランディングページには「実際の求人をもとに、企業名を伏せて掲載」した求人例が10件掲載されています（公式の求人一覧では企業名を公開しています）。当サイトで年収・勤務地・企業の種類を集計しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">種類</th>
                <th className="text-left px-3 py-2 border-b">企業（公式の表記）</th>
                <th className="text-left px-3 py-2 border-b">ポジション</th>
                <th className="text-right px-3 py-2 border-b">年収</th>
                <th className="text-right px-3 py-2 border-b">年間休日</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((j, i) => (
                <tr key={i}>
                  <td className="px-3 py-2 border-b whitespace-nowrap">{j.type}</td>
                  <td className="px-3 py-2 border-b">{j.company}</td>
                  <td className="px-3 py-2 border-b">{j.role}</td>
                  <td className="text-right px-3 py-2 border-b whitespace-nowrap">{j.min.toLocaleString()}〜{j.max.toLocaleString()}万円</td>
                  <td className="text-right px-3 py-2 border-b">{j.holidays}日</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>企業の種類：</strong>事業会社{jigyoCount}件、支援会社{shienCount}件です。公式サイトは保有求人全体について「事業会社と広告代理店をほぼ半々」としているため、この10件の比率は全体の比率とは異なります。</li>
          <li><strong>年収：</strong>下限は{minLow}万円から、上限は最大{maxHigh.toLocaleString()}万円です。下限の中央値は{minMedian}万円、上限の中央値は{maxMedian}万円でした。</li>
          <li><strong>勤務地：</strong>10件すべてが東京です。「リモート可」「リモート相談可」と記載された求人が3件、「ハイブリッド」と記載された求人が1件ありました。</li>
          <li><strong>応募条件：</strong>「社会人経験1年以上（業界・職種不問）」とする求人が1件あり、他の9件はマーケティングや関連業務の実務経験を求めています。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={LP_URL} className="underline">Be Marketer Career 公式サイト「ご紹介している求人の例」</a>（2026年11月27日確認。12月27日に同じ10件の掲載を確認）。集計は当サイトによるもので、10件は公式が選んで掲載した例です。保有求人全体の傾向を示すものではありません。
        </p>

        <h2>公式の求人一覧で公開中の求人555件の集計（当サイト調べ）</h2>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトの求人一覧では、2026年12月時点で555件（268社）の求人が企業名つきで公開されています。公式サイトは、サイトに載せている求人は一部で、そのほかの求人は会員登録と面談のあとに紹介すると案内しています。当サイトで公開中の555件を集計しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公開中の求人</th><td className="px-3 py-2 border-b">555件・268社（募集終了の263件は参考として別に掲載）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">企業の種類</th><td className="px-3 py-2 border-b">支援会社347件（約63％）・事業会社208件（約37％）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">勤務地</th><td className="px-3 py-2 border-b">東京都を含む求人464件（約84％）、東京都を含まない求人91件。大阪府37件、愛知県15件、神奈川県14件など</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">年収</th><td className="px-3 py-2 border-b">下限の中央値450万円・上限の中央値700万円。上限が1,000万円以上の求人は127件</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">働き方</th><td className="px-3 py-2 border-b">リモートの記載あり237件（うちフルリモート8件）、フレックスの記載あり181件</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">職種未経験OK</th><td className="px-3 py-2 border-b">201件（約36％）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">雇用形態</th><td className="px-3 py-2 border-b">正社員541件・契約社員14件</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">職種（件数上位）</th><td className="px-3 py-2 border-b">Web広告運用・SEO 161件、マーケティングコンサルタント85件、マーケティングディレクター・CMO 67件、販促企画・営業企画61件</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトは保有する求人票全体について「事業会社と広告代理店をほぼ半々」としていますが、公開中の求人では支援会社が約6割でした。勤務地は東京都が中心ですが、東京都以外の求人も公開されています。リモート・未経験OKなどは公式サイトの区分にもとづくもので、条件の詳細は求人ごとに異なります。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={JOBS_URL} className="underline">Be Marketer Career「マーケティング職の転職・求人一覧」</a>（2026年12月27日確認）。集計は当サイトによるもので、公開されている求人のみが対象です。非公開の求人は含みません。年収の中央値は、下限の記載がある549件・上限の記載がある553件で計算しています。
        </p>

        <h2>公式サイトに掲載されている数値の読み方</h2>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトには次の3つの数値が掲載されています。いずれも運営会社の自社表記で、当サイトでは第三者の資料で確かめることはできていません。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">公式の表記</th>
                <th className="text-left px-3 py-2 border-b">対象範囲（公式の注記）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">サービス登録者 7,130名</td><td className="px-3 py-2 border-b">Be Marketer全体（スクール・副業支援を含む）、2026年10月現在</td></tr>
              <tr><td className="px-3 py-2 border-b">マーケティング職の求人票 1,800件</td><td className="px-3 py-2 border-b">事業会社・広告代理店、2026年10月現在</td></tr>
              <tr><td className="px-3 py-2 border-b">公開中の求人 555件・268社</td><td className="px-3 py-2 border-b">公式の求人一覧で公開している求人（2026年12月時点）。上記の求人票1,800件には非公開の求人も含まれます</td></tr>
              <tr><td className="px-3 py-2 border-b">お会いしたマーケター 1,800人以上</td><td className="px-3 py-2 border-b">Be Marketerサービス全体の累計（運営会社の発表ではスクールと副業支援の2事業で延べ1,815名）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-2">
          登録者数と面談人数は、転職エージェントを開始する前のスクール・副業支援の実績を含む数値で、転職支援の実績ではありません。
          転職支援の実績を示す公的な数値として、厚生労働省「人材サービス総合サイト」には就職者数と6か月以内の離職者数が登録されますが、
          2026年11月27日時点でリフリード株式会社の欄は令和2年度から令和7年度まですべて「-」で、手数料・返戻金制度の欄も「未」表示です。許可から日が浅いため、実績が登録される前の段階です。
          なお、運営会社は自社サイトの「取扱職種の範囲等」で、求人企業向けの返戻金制度（入社1か月以内の自己都合退職で紹介手数料の50％、3か月以内で30％を返金するなど）と、紹介手数料の上限（就職後1年間の賃金の50％、消費税別）を掲載しています（<a href={SCOPE_URL} className="underline">2026年12月27日確認</a>）。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">Be Marketer Career 公式サイト</a>・<a href={NEWS_URL} className="underline">リフリード株式会社のお知らせ（2026年10月7日）</a>・<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」</a>（令和8年11月1日現在の掲載情報）。いずれも2026年11月27日確認。
        </p>

        <h2>登録から入社までの流れ</h2>
        <ol className="space-y-2 text-sm text-text-secondary list-decimal pl-5 mb-3">
          <li><strong>会員登録：</strong>氏名・生年月日・電話番号・メールアドレスを登録し、マーケティングの実務経験・現在の職種・希望年収・転職の時期・希望する転職先（事業会社か支援会社か）の5つの質問に答えます。</li>
          <li><strong>無料カウンセリング：</strong>これまでの経歴や希望条件、キャリアプランを確認し、職務経歴書の添削も行うと案内しています。</li>
          <li><strong>求人の提案：</strong>希望に合う求人を、企業から聞き取った採用の背景・課題とあわせて紹介するとしています。</li>
          <li><strong>面接の調整・対策：</strong>面接日程の調整と、面接ごとの対策を行うと案内しています。</li>
          <li><strong>内定・入社：</strong>年収の交渉や入社時期の調整を行うとしています。</li>
        </ol>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトでは、利用者は在職中の方が大半で、登録から内定までの目安は1〜3か月としています。
          また、「合わない求人は紹介しない」「転職を急かさない」方針を掲げ、面談の結果「今は動かない方がいい」と伝えることもあると記載しています。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">面談</th><td className="px-3 py-2 border-b">60分・オンライン。平日夜・土曜も可能。求人の紹介を受けるには面談が必要</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">勤務地</th><td className="px-3 py-2 border-b">首都圏近郊の求人が最も多いが、全国に求人があり、地方での就職・地方から首都圏への就職の両方が可能</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">リモート</th><td className="px-3 py-2 border-b">フルリモート可や週2日出社などの求人はあるが、すべての求人がリモート可ではない。出社条件は求人ごとに面談で伝える</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">在職中の利用</th><td className="px-3 py-2 border-b">本人の同意なく利用の事実を開示せず、許可なく在籍中の企業を含む求人企業へ経歴や個人情報を渡さない</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">併用・退会</th><td className="px-3 py-2 border-b">他の転職エージェントとの併用は可能。退会・配信停止はメールやチャットツールでいつでも連絡できる</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">登録後の連絡</th><td className="px-3 py-2 border-b">翌営業日までにメールで初回面談を案内。必要に応じて電話の場合もある。履歴書・職務経歴書がなくても面談で一緒に作成できる（2026年12月27日確認）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">個人情報・苦情</th><td className="px-3 py-2 border-b">本人の請求があれば登録情報を開示し、事実と異なる内容は訂正（削除を含む）する。苦情の申出先は職業紹介責任者（03-4455-4758）（2026年12月27日確認）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">担当アドバイザー</th><td className="px-3 py-2 border-b">氏名は非公開。公式サイトでは「マーケティング歴10年以上」「フリーランス・転職支援サービスで5,000名以上の職務経歴書の添削とカウンセリングを実施」などの経験を持つアドバイザーが担当すると案内</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={LP_URL} className="underline">Be Marketer Career 公式サイト「ご登録から入社までの流れ」「カウンセリングを担当するアドバイザー」</a>・<a href={FAQ_URL} className="underline">「よくある質問」</a>・<a href={SCOPE_URL} className="underline">「取扱職種の範囲等」</a>（流れは2026年11月27日、表の内容は12月14日・27日に確認）。上記は公式の案内であり、当サイトがサービスを利用して確かめた内容ではありません。
        </p>

        <h2>同じマーケティング職特化のデジレカとの比較</h2>
        <p className="text-sm text-text-secondary mb-3">
          当サイトで解説しているマーケティング職特化の転職エージェント<Link href="/review/digireka/" className="text-teal underline">デジレカ</Link>と、公開情報を並べると次のとおりです。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">項目</th>
                <th className="text-left px-3 py-2 border-b">Be Marketer Career</th>
                <th className="text-left px-3 py-2 border-b">デジレカ</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">運営会社</td><td className="px-3 py-2 border-b">リフリード株式会社（東京都渋谷区）</td><td className="px-3 py-2 border-b">株式会社マルニ（東京都世田谷区）</td></tr>
              <tr><td className="px-3 py-2 border-b">許可年月日</td><td className="px-3 py-2 border-b">2026年10月1日</td><td className="px-3 py-2 border-b">2020年11月1日</td></tr>
              <tr><td className="px-3 py-2 border-b">求人数の公式表記</td><td className="px-3 py-2 border-b">求人票1,800件（2026年10月現在）</td><td className="px-3 py-2 border-b">公式サイトに記載なし</td></tr>
              <tr><td className="px-3 py-2 border-b">厚生労働省の就職者数</td><td className="px-3 py-2 border-b">登録なし（全年度「-」）</td><td className="px-3 py-2 border-b">登録なし（全年度「-」）</td></tr>
              <tr><td className="px-3 py-2 border-b">関連事業</td><td className="px-3 py-2 border-b">マーケター育成スクール／副業・フリーランスの案件紹介</td><td className="px-3 py-2 border-b">未経験者向けの無料講座</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：Be Marketer Careerは本ページ記載の各出典（2026年11月27日確認）。デジレカは当サイトの<Link href="/review/digireka/" className="underline">デジレカの解説ページ</Link>（公式サイト・厚生労働省「人材サービス総合サイト」を2026年11月14日に確認）。
        </p>

        <h2 id="reviews">Be Marketer Careerの口コミ・評判について【2026年11月27日時点】</h2>
        <p className="text-sm text-text-secondary mb-3">
          Be Marketer Careerは2026年10月6日に始まったサービスで、2026年11月27日時点では利用者による口コミを確認できませんでした。当サイトで確認した内容は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">確認したもの</th>
                <th className="text-left px-3 py-2 border-b">結果（2026年11月27日）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">Web検索（「Be Marketer Career 評判」「同 口コミ」）</td><td className="px-3 py-2 border-b">転職支援の利用者の投稿は見つからず。表示されるのは同じ運営会社のスクール「Be Marketer」に関する記事です。</td></tr>
              <tr><td className="px-3 py-2 border-b">ITreview「Be Marketer」（スクールの掲載ページ）</td><td className="px-3 py-2 border-b">評価対象のレビュー0件。スクールの掲載で、転職支援の評価ではありません。</td></tr>
              <tr><td className="px-3 py-2 border-b">厚生労働省「人材サービス総合サイト」（リフリード株式会社）</td><td className="px-3 py-2 border-b">就職者数・6か月以内の離職者数は令和2年度〜令和7年度まですべて「-」（許可が2026年10月1日のため）。</td></tr>
              <tr><td className="px-3 py-2 border-b">Web検索の再確認（2026年12月14日）</td><td className="px-3 py-2 border-b">上位はサービスの解説記事と、スクール「Be Marketer」の記事で、転職支援の利用者による投稿は引き続き見つかりませんでした。</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="font-bold text-navy mt-6 mb-2">公式サイトに掲載されている「相談した方の声」3件</h3>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトには、相談した方の声が3件掲載されています。運営会社が掲載した事例で、第三者の口コミサイトの投稿ではありません。内容を当サイトで要約しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">相談前（公式表記）</th>
                <th className="text-left px-3 py-2 border-b">相談後（公式表記）</th>
                <th className="text-left px-3 py-2 border-b">内容（当サイトの要約）</th>
              </tr>
            </thead>
            <tbody>
              {voices.map((v, i) => (
                <tr key={i}>
                  <td className="px-3 py-2 border-b">{v.profile}</td>
                  <td className="px-3 py-2 border-b">{v.result}</td>
                  <td className="px-3 py-2 border-b">{v.point}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          3件とも、経歴の整理や強みの言語化を評価する内容です。3件目は転職ではなく、同じBe Marketerの業務委託サービス（Be Marketer Works）での事例です。
          年収の変化や、紹介された求人の数に触れた声はありませんでした。
        </p>
        <p className="text-sm text-text-secondary mb-2">
          スクール「Be Marketer」の受講者の声や運営会社の発表している数値は、転職支援の利用者の評価ではないため、当サイトでは口コミとして扱っていません。
          口コミが少ない段階では、次の点を初回面談で確認すると、他の転職エージェントと比べやすくなります。
        </p>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li>紹介できる求人のうち、事業会社と広告代理店・支援会社の割合（公式は全体で「ほぼ半々」と案内）</li>
          <li>希望する地域・リモート条件の求人が何件あるか（公開中の求人555件のうち、東京都を含まない求人は91件でした）</li>
          <li>担当者のマーケティング実務の経験と、スクール・副業支援との関係（転職支援だけを受けられるか）</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href="https://www.itreview.jp/products/be-marketer" rel="nofollow noopener" target="_blank" className="underline">ITreview「Be Marketer」</a>・<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」</a>（2026年11月27日確認）・<a href={LP_URL} className="underline">Be Marketer Career 公式サイト「相談した方の声」</a>（2026年12月14日確認）。口コミが確認でき次第、本ページに追記します。
        </p>

        <h2>Be Marketer Careerが向いている人・他サービスと併用したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>広告運用・SEO・SNS・CRMなどの実務経験があり、マーケティング職で転職したい人</li>
              <li>事業会社（インハウス）と広告代理店・支援会社の求人を比べたい人</li>
              <li>東京の求人を中心に転職先を探している人（公開中の求人555件のうち464件が東京都を含みます）</li>
              <li>副業・業務委託も含めて働き方を相談したい人（同じBe Marketerの案件紹介サービスがあります）</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスとの併用を検討したい人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>実績のあるマーケティング職特化のエージェントも比べたい人 →<Link href="/review/digireka/" className="text-teal underline">デジレカ</Link>が候補です</li>
              <li>Web・クリエイティブ職も含めて探したい人 →<Link href="/review/mynavi-creator/" className="text-teal underline">マイナビクリエイター</Link>や<Link href="/review/highfive/" className="text-teal underline">HIGH-FIVE</Link>が候補です</li>
              <li>東京以外の求人や、マーケティング職以外も比べたい人 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>や<Link href="/review/doda/" className="text-teal underline">doda</Link>などの総合型が向いています</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          転職エージェントの選び方は<Link href="/knowledge/how-to-choose/" className="text-teal underline">転職エージェントの選び方</Link>でも解説しています。
        </p>

        <h2>Be Marketer Career よくある質問</h2>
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
          Be Marketer Careerは、マーケター向けのスクールと副業・フリーランスの案件紹介を運営するリフリード株式会社が、2026年10月に開始したマーケティング職専門の転職エージェントです。
          有料職業紹介事業の許可（13-ユ-320110）を受けており、求職者の費用はかかりません。
          開始から日が浅く、厚生労働省に登録された就職実績はまだないため、公式の求人数表記とあわせて、希望する職種・勤務地の求人があるかを面談で直接ご確認ください。
        </p>
        <p className="text-sm text-text-secondary mb-8">
          公式サイト：<a href={OFFICIAL_URL} className="text-teal underline">Be Marketer Career（be-marketer.com/career）</a>
          ご利用前に、公式サイトにて最新情報をご確認ください。
        </p>

        <FelmatCta slug="be-marketer-career" heading="Be Marketer Careerの公式サイトで無料登録する" note="会員登録から入社まで無料です（公式サイトより）。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">Be Marketer Careerを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/digireka/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              デジレカの詳細
            </Link>
            <Link href="/review/mynavi-creator/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              マイナビクリエイターの詳細
            </Link>
            <Link href="/review/recruit-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リクルートエージェントの詳細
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
