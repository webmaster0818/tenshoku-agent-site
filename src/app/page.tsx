import type { Metadata } from "next";
import Link from "next/link";
import { BIZREACH_JOBS, DODA_JOBS, JAC_JOBS, MYNAVI_JOBS, RECRUIT_JOBS } from "@/data/stats";
import TopMotion from "@/components/TopMotion";
import { REVIEW_COUNT } from "@/data/review-list";
import { COMPANY_COUNT } from "@/data/company-list";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  // 2026-11-24 施主 mi26rock 判断A（③ 1574578475896016927）：10/28 に足した「企業の年収ランキング」を title から外し、比較・ランキングに戻す。年収ランキングは description とページ内の案内に残す
  title: `転職エージェント比較・ランキング【2026年最新】${REVIEW_COUNT}サービスを一次情報で比較｜転職エージェント比較ラボ`,
  description:
    `転職エージェント・転職サービス${REVIEW_COUNT}件を、求人数・得意分野・対応年代の公表情報で比較します。あわせて有価証券報告書にもとづく企業別の平均年収を${COMPANY_COUNT}社ぶん公開し、20業界の年収ランキングにまとめています。年代別・目的別の選び方も解説しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職エージェント比較ラボ【2026年最新】",
    description: `転職エージェント${REVIEW_COUNT}サービスと、有価証券報告書準拠の企業年収${COMPANY_COUNT}社を比較できるサイトです。`,
  },
};

// affiliate に提携リンクを入れたサービスだけ、公式サイトへのCTAを表示する。
// 提携のないサービスには出さない(計測できない外部送客を増やさないため)。
// 画像引用元としての公式サイトリンクは、提携の有無にかかわらず nofollow で設置する。
const agents = [
  {
    rank: 1,
    name: "リクルートエージェント",
    jobs: `公開${RECRUIT_JOBS.publicCount}＋非公開${RECRUIT_JOBS.privateCount}（${RECRUIT_JOBS.asOf}時点の公式表示）`,
    strength: "全業界・全職種",
    age: "全年代",
    feature: "公開求人と非公開求人の両方を扱う総合型のサービスです。幅広い業界・職種をカバーし、書類添削・面接対策・年収交渉まで担当者が支援します。",
    pros: ["公開求人・非公開求人ともに件数が多く、選択肢を広げやすいです", "全国に拠点があり、地方転職にも対応しています", "年収交渉や入社日の調整を担当者に任せられます"],
    cons: ["担当者の質にばらつきがあります", "求人数が多いため、情報の取捨選択が必要です"],
    recommend: "できるだけ多くの求人から選びたい方、初めて転職エージェントを利用する方",
    href: "/review/recruit-agent/",
    slug: "recruit-agent",
    official: "https://www.r-agent.com/",
    affiliate: null as string | null,
  },
  {
    rank: 2,
    name: "doda（デューダ）",
    jobs: `${DODA_JOBS.count}（非公開求人を含む・${DODA_JOBS.updatedAt}更新の公式表示）`,
    strength: "全業界・ITに強い",
    age: "20代〜40代",
    feature: "転職サイトとエージェントの一体型サービスです。スカウト機能で企業から直接オファーが届きます。",
    pros: ["転職サイトとエージェントを併用できます", "スカウト機能で思わぬ求人に出会えます", "転職フェアなどのイベントが充実しています"],
    cons: ["メールの量が多くなりがちです", "ハイクラス求人は専門エージェントと比べて少ない傾向にあります"],
    recommend: "自分でも求人を探しつつエージェントのサポートも受けたい方",
    href: "/review/doda/",
    slug: "doda",
    official: "https://doda.jp/",
    affiliate: null as string | null,
  },
  {
    rank: 3,
    name: "マイナビ転職エージェント",
    jobs: `公開${MYNAVI_JOBS.publicCount}（公式の公開求人検索の表示・当サイトが${MYNAVI_JOBS.checkedAt}に確認）`,
    strength: "IT・メーカー・営業",
    age: "20代〜30代前半",
    feature: "20代・第二新卒に強く、手厚いサポートが特徴です。初めての転職に適しています。",
    pros: ["20代・第二新卒向けの求人が豊富です", "キャリアアドバイザーのサポートが丁寧です", "書類添削・面接対策が充実しています"],
    cons: ["30代後半以降の求人は少なめです", "求人総数は大手と比べて少ない傾向にあります"],
    recommend: "20代で初めて転職する方、手厚いサポートを求める方",
    href: "/review/mynavi/",
    slug: "mynavi",
    official: "https://mynavi-agent.jp/",
    affiliate: null as string | null,
  },
  {
    rank: 4,
    name: "ビズリーチ",
    jobs: `${BIZREACH_JOBS.count}（公式の求人検索の掲載件数・当サイトが${BIZREACH_JOBS.checkedAt}に確認）`,
    strength: "ハイクラス・管理職",
    age: "30代〜50代",
    feature: "年収600万円以上のハイクラス求人に特化しています。ヘッドハンターからスカウトが届くスカウト型のサービスです。",
    pros: ["ハイクラス・高年収求人が豊富です", "企業とヘッドハンターの両方からスカウトが届きます", "自分の市場価値を把握できます"],
    cons: ["一部に有料プランがあります", "年収が低いとスカウトが少ない場合があります"],
    recommend: "年収600万円以上でキャリアアップを目指す方",
    href: "/review/bizreach/",
    slug: "bizreach",
    official: "https://www.bizreach.jp/",
    affiliate: null as string | null,
  },
  {
    rank: 5,
    name: "JACリクルートメント",
    jobs: `${JAC_JOBS.count}（非公開求人を含む・${JAC_JOBS.asOf}時点の公式表示）`,
    strength: "ハイクラス・外資系",
    age: "30代〜50代",
    feature: "ハイクラス・外資系転職に特化しています。コンサルタントの専門性と質が高いのが特徴です。",
    pros: ["外資系・グローバル企業の求人が豊富です", "コンサルタントが業界に精通しています", "年収などの条件交渉や入社日の調整を支援しています"],
    cons: ["求人数は大手総合型より少ない傾向にあります", "経験が浅いと紹介が少ない場合があります"],
    recommend: "外資系企業やグローバル企業への転職を考えている方",
    href: "/review/jac/",
    slug: "jac",
    official: "https://www.jac-recruitment.jp/",
    affiliate: null as string | null,
  },
];

const faqData = [
  { q: "転職エージェントとは何ですか？", a: "転職エージェントとは、求職者と企業の間に立ち、転職活動をサポートする人材紹介サービスです。キャリアカウンセリング、求人紹介、書類添削、面接対策、年収交渉など、転職活動全般を無料でサポートします。" },
  { q: "転職エージェントは本当に無料ですか？", a: "はい、転職エージェントのサービスは求職者にとって無料です。転職エージェントは、求職者の入社が決まった際に企業から成功報酬を受け取るビジネスモデルのため、求職者に費用が発生することはありません。" },
  { q: "複数の転職エージェントに登録しても問題ありませんか？", a: "はい、複数の転職エージェントに登録することは一般的です。むしろ2〜3社に登録して比較することをおすすめします。エージェントごとに保有求人や得意分野が異なるため、複数登録することで選択肢が広がります。" },
  { q: "転職エージェントと転職サイトの違いは何ですか？", a: "転職サイトは自分で求人を検索して応募するサービスです。一方、転職エージェントは担当のキャリアアドバイザーがつき、求人紹介から面接対策、年収交渉まで一貫してサポートします。dodaのように両方の機能を持つサービスもあります。" },
  { q: "転職エージェントの利用の流れを教えてください", a: "一般的な流れは以下の通りです。(1) 登録・申し込み (2) キャリアアドバイザーとの面談 (3) 求人紹介・書類添削 (4) 応募・面接対策 (5) 内定・年収交渉 (6) 入社。登録から内定まで平均2〜3ヶ月程度です。" },
  { q: "20代におすすめの転職エージェントはどこですか？", a: "20代にはマイナビ転職エージェントとリクルートエージェントがおすすめです。マイナビ転職エージェントは20代・第二新卒向けの求人が豊富で手厚いサポートが特徴です。リクルートエージェントは求人数が多く、幅広い選択肢から選べます。" },
  { q: "ハイクラス転職におすすめのエージェントは？", a: "ハイクラス転職にはビズリーチとJACリクルートメントがおすすめです。ビズリーチは年収600万円以上の求人に特化したスカウト型サービス、JACリクルートメントは外資系・グローバル企業に強く、コンサルタントの質が高いことで知られています。" },
  { q: "転職エージェントに断られることはありますか？", a: "経歴やスキル、希望条件によっては、紹介できる求人がないと判断された場合にサポートを断られることがあります。その場合は、別のエージェントに登録するか、転職サイトを併用することをおすすめします。" },
  { q: "転職エージェントの担当者は変更できますか？", a: "はい、担当者の変更は可能です。多くの転職エージェントでは、担当者との相性が合わない場合、問い合わせ窓口やマイページから変更を依頼できます。遠慮せずに申し出ることが大切です。" },
  { q: "在職中でも転職エージェントは利用できますか？", a: "はい、在職中でも利用できます。むしろ転職エージェント利用者の多くは在職中です。面談や面接の日程は、平日夜や土曜日にも対応しているエージェントが多いため、仕事を続けながら転職活動を進められます。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

// 口コミ・評判ページのうち、上のカードに載せていない提携サービス（2026-12-30・内部リンク）
const TOP_REVIEW_LINKS = [
  { href: "/review/daini-agent-neo/", label: "第二新卒エージェントneo（20代・第二新卒）" },
  { href: "/review/caricon/", label: "キャリコン（20代・エージェント紹介）" },
  { href: "/review/techclips/", label: "TechClipsエージェント（ITエンジニア）" },
  { href: "/review/tsuginoshigoto/", label: "ツギノシゴト（未経験エンジニア）" },
  { href: "/review/security-work/", label: "セキュリティーワーク（警備）" },
  { href: "/review/oshigoto-lab/", label: "お仕事ラボ（薬剤師）" },
  { href: "/review/nishima-pharma/", label: "にしまファーマ（医療業界）" },
  { href: "/review/rex-advisors/", label: "レックスアドバイザーズ（会計士・税理士）" },
  { href: "/review/yamato-hc/", label: "ヤマトヒューマンキャピタル（M&A・コンサル）" },
  { href: "/review/remedy/", label: "リメディ（コンサル・M&A）" },
  { href: "/review/carinar/", label: "CARINAR（エージェント指名型）" },
  { href: "/review/axis-consulting/", label: "AXIS Agent（コンサル）" },
  { href: "/review/ties/", label: "タイズ（関西のメーカー）" },
  { href: "/review/saasfield/", label: "SaaSfield（SaaS業界）" },
  { href: "/review/recruit-direct-scout/", label: "リクルートダイレクトスカウト（スカウト型）" },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <TopMotion />

      {/* オープニング（2026-10-30 ryden.co.jp 風・試作）。
          html[data-tl-intro] のときだけ表示。セッション初回のみ・reduce では出さない。
          文字は CSS の attr() で描くので DOM のテキストは増えない。CSS アニメだけで必ず消える。 */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;window.__tlT0=performance.now();d.setAttribute('data-tl','1');var k='tl-intro-seen';var s=null;try{s=sessionStorage.getItem(k);sessionStorage.setItem(k,'1')}catch(e){}if(!s){d.setAttribute('data-tl-intro','1');window.__tlIntro=1}}}catch(e){}",
        }}
      />
      <div className="tl-intro" aria-hidden="true">
        <div className="tl-intro-word">
          {"TENSHOKU AGENT LAB".split("").map((c, i) => (
            <span key={i} className="tl-intro-c" data-c={c === " " ? "\u00a0" : c} style={{ ["--i" as string]: i }} />
          ))}
        </div>
        <div className="tl-intro-bar" />
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-warm-gray">
        <img
          src="/hero-businessman.jpg"
          alt="スーツのネクタイを整えるビジネスパーソン"
          className="tl-hero-img absolute inset-0 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-xl">
            <p className="tl-eyebrow text-teal font-bold text-xs tracking-[0.3em] mb-5">{"TENSHOKU AGENT LAB 2026".split("").map((c, i) => (<span key={i} className="tl-char" style={{ ["--i" as string]: i }}>{c}</span>))}</p>
            <h1 className="tl-h1 text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight mb-6">
              <span className="tl-mask"><span className="tl-mask-in">転職エージェントと企業年収を</span></span><br />
              <span className="tl-mask"><span className="tl-mask-in tl-mask-2">公表情報で比較</span></span>
            </h1>
            <p className="tl-in tl-d3 text-text-secondary text-base sm:text-lg mb-10 leading-relaxed">
              転職エージェント・転職サービス<strong className="tl-marker">{REVIEW_COUNT}件</strong>を、求人数・サポート内容・得意分野の公表情報で比較しています。
              あわせて<strong className="tl-marker tl-marker-2">有価証券報告書にもとづく企業別の平均年収を{COMPANY_COUNT}社</strong>ぶん公開しています。
            </p>
            <div className="tl-in tl-d4 flex flex-col sm:flex-row gap-4">
              <a href="#ranking" className="btn-accent text-lg px-8 py-4">ランキングを見る</a>
              <a href="#comparison" className="btn-primary text-lg px-8 py-4">比較表を見る</a>
            </div>
            <p className="tl-in tl-d4 mt-6 text-sm text-text-secondary leading-relaxed">
              年収ランキングをお探しの方へ：企業の平均年収は<a href="#company-db" className="text-teal font-bold underline">20業界の年収ランキング（有価証券報告書）</a>にまとめています。転職エージェント各社の年収アップ率・年収アップ額は<Link href="/compare/salary-up/" className="text-teal font-bold underline">年収アップ実績の比較（公表値と定義の一覧）</Link>にまとめています。年収アップを目指した転職には、<Link href="/type/high-class/" className="text-teal font-bold underline">ハイクラス向け転職エージェントの比較</Link>をご覧ください。
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-warm-gray border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: `${REVIEW_COUNT}件`, label: "掲載エージェント・サービス" },
              { num: `${COMPANY_COUNT}社`, label: "企業別の年収データ(有価証券報告書)" },
              { num: "20業界", label: "年収ランキング" },
              { num: "無料", label: "エージェント利用料金" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl sm:text-3xl font-extrabold text-teal tabular-nums" data-countup>{stat.num}</p>
                <p className="text-sm text-text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="comparison" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="section-title section-title--center"><span className="inline-block">比較の起点となる</span><span className="inline-block">大手・ハイクラス系</span><span className="inline-block">5社の比較表</span></h2>
        <p className="text-center text-text-secondary text-sm mb-8 -mt-4">
          当サイトは{REVIEW_COUNT}サービスを掲載しています。下表はそのうち、求人数や知名度の面で最初の比較対象になりやすい5社です。
          順番は掲載順で、優劣の順位ではありません。
          <Link href="/review/" className="text-teal underline ml-1">{REVIEW_COUNT}サービスの一覧を見る</Link>
        </p>
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="comparison-table min-w-[700px]">
            <thead>
              <tr>
                <th>No.</th>
                <th>エージェント名</th>
                <th>求人数</th>
                <th>得意分野</th>
                <th>対応年代</th>
                <th>特徴</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((a) => (
                <tr key={a.rank}>
                  <td>
                    <span className={`rank-badge rank-badge--${a.rank}`}>{a.rank}</span>
                  </td>
                  <td className="font-bold text-navy whitespace-nowrap">{a.name}</td>
                  <td className="text-sm">{a.jobs}</td>
                  <td className="text-sm">{a.strength}</td>
                  <td className="text-sm whitespace-nowrap">{a.age}</td>
                  <td className="text-sm">{a.feature}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Ranking Detail */}
      <section id="ranking" className="bg-warm-gray py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="section-title section-title--center"><span className="inline-block">大手・ハイクラス系</span><span className="inline-block">5社の詳細</span></h2>
          <p className="text-center text-text-secondary text-sm mb-8 -mt-4">
            番号は掲載順です。当サイトでは優劣による順位を設けていません。求人数は各社の公表値で、更新日は各詳細ページに記載しています。
          </p>
          <div className="space-y-8">
            {agents.map((a) => (
              <article key={a.rank} className="card-hover p-6 sm:p-8">
                <div className="flex items-start gap-4 mb-5">
                  <span className={`rank-badge rank-badge--${a.rank}`}>{a.rank}</span>
                  <div>
                    <h3 className="text-xl font-extrabold text-navy">
                      <Link href={a.href} className="hover:text-teal transition-colors">{a.name}</Link>
                    </h3>
                    <p className="text-sm text-text-muted mt-1">求人数：{a.jobs} ／ 対応年代：{a.age}</p>
                  </div>
                </div>
                <Link href={a.href} className="block rounded-xl overflow-hidden border border-border mb-5 hover:border-teal transition-colors">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/agent-ss/ss-${a.slug}.jpg`}
                    alt={`${a.name} 公式サイト`}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                  <p className="text-[10px] text-text-muted px-3 py-2 text-right">
                    画像引用: <a href={a.official} target="_blank" rel="nofollow noopener noreferrer" className="underline">{a.name} 公式サイト</a>（2026年9月24日時点）
                  </p>
                </Link>

                <p className="text-text-secondary leading-relaxed mb-5">{a.feature}</p>

                <div className="grid sm:grid-cols-2 gap-4 mb-5">
                  <div className="bg-teal/5 rounded-xl p-4">
                    <p className="font-bold text-teal text-sm mb-2">メリット</p>
                    <ul className="space-y-1.5">
                      {a.pros.map((p, i) => (
                        <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                          <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>{p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-warm-gray rounded-xl p-4">
                    <p className="font-bold text-navy-light text-sm mb-2">デメリット</p>
                    <ul className="space-y-1.5">
                      {a.cons.map((c, i) => (
                        <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                          <span className="text-text-muted mt-0.5 flex-shrink-0">&#9651;</span>{c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="text-sm text-text-secondary mb-4">
                  <span className="font-bold text-navy">こんな方におすすめ：</span>{a.recommend}
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href={a.href} className="btn-primary text-sm px-6 py-3">
                    詳細レビューを読む
                  </Link>
                  {a.affiliate && (
                    <a
                      href={a.affiliate}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="btn-accent text-sm px-6 py-3 text-center"
                    >
                      公式サイトで無料登録
                      <span className="ml-1.5 text-[10px] font-normal opacity-80">PR</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose Quick Guide */}
      <section id="purpose-guide" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="section-title section-title--center" id="age-guide"><span className="inline-block">年代別・</span><span className="inline-block">目的別ガイド</span></h2>
        <p className="text-center text-text-secondary text-sm mb-8 -mt-4">状況に応じた選び方と詳細ガイドを掲載しています。</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { label: "20代・第二新卒", desc: "マイナビ＋リクルートの2社登録が一般的です。手厚いサポートと豊富な求人により、初めての転職でも進めやすい組み合わせです。", color: "bg-teal/10 border-teal/20", href: "/age/20s/", links: [{ t: "第二新卒ガイド", h: "/type/second-new-grad/" }] },
            { label: "30代・キャリアアップ", desc: "リクルート＋dodaの2社登録をおすすめします。豊富な求人とスカウト機能で選択肢を広げられます。", color: "bg-white border-border", href: "/age/30s/", links: [{ t: "40代はこちら", h: "/age/40s/" }, { t: "50代はこちら", h: "/age/50s/" }] },
            { label: "ハイクラス転職", desc: "ビズリーチ＋JACをおすすめします。年収600万円以上の方は、スカウト型サービスで市場価値を確認できます。", color: "bg-white border-border", href: "/type/high-class/", links: [{ t: "ビズリーチの評判", h: "/review/bizreach/" }, { t: "JACの評判", h: "/review/jac/" }] },
            { label: "IT・エンジニア", desc: "IT特化型の併用が有効です。レバテック・ユニゾンキャリアなど専門エージェントを比較しています。", color: "bg-white border-border", href: "/type/it-engineer/", links: [{ t: "レバテックの評判", h: "/review/levtech/" }, { t: "ユニゾンキャリアの評判", h: "/review/unison-career/" }] },
            { label: "未経験からの転職", desc: "未経験歓迎求人の多い総合型と対象特化型を組み合わせることで、キャリアチェンジを進めやすくなります。", color: "bg-white border-border", href: "/type/inexperienced/", links: [{ t: "20代の入口: 転職AGENT Navi", h: "/review/agent-navi/" }, { t: "Re:WORKエージェントの口コミ・評判", h: "/review/rework/" }] },
            { label: "女性の転職", desc: "ライフイベントを見据えた相談には女性特化型が適しています。女性向けエージェントの選び方を解説しています。", color: "bg-white border-border", href: "/type/women/", links: [{ t: "type女性の転職エージェント", h: "/review/type-woman/" }, { t: "リアルミーキャリアの口コミ・評判", h: "/review/realme-career/" }] },
          ].map((g) => (
            <div key={g.label} className={`rounded-2xl border p-6 ${g.color}`}>
              <Link href={g.href} className="group">
                <h3 className="font-extrabold text-navy text-lg mb-2 group-hover:underline">{g.label} →</h3>
              </Link>
              <p className="text-sm text-text-secondary leading-relaxed mb-3">{g.desc}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {g.links.map((l) => (
                  <Link key={l.h} href={l.h} className="text-xs font-semibold text-teal underline">{l.t}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center text-sm text-text-secondary">
          エリアから探す:
          <Link href="/area/tokyo/" className="text-teal underline mx-2">東京</Link>
          <Link href="/area/osaka/" className="text-teal underline mx-2">大阪</Link>
          <Link href="/area/nagoya/" className="text-teal underline mx-2">名古屋</Link>
          <Link href="/area/fukuoka/" className="text-teal underline mx-2">福岡</Link>
          <span className="mx-2 text-black/20">|</span>
          <Link href="/type/freelance/" className="text-teal underline mx-2">フリーランス</Link>
          <Link href="/type/freeter/" className="text-teal underline mx-2">フリーター</Link>
        </div>
      </section>

      {/* Company Salary DB */}
      <section id="company-db" className="bg-warm-gray py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="section-title section-title--center"><span className="inline-block">企業年収データベース</span><span className="inline-block">【有価証券報告書ベース】</span></h2>
          <p className="text-center text-text-secondary text-sm mb-8 -mt-4">
            上場企業の平均年収を有価証券報告書の一次データで整理し、20業界の年収ランキングと企業別の転職ガイドを公開しています。
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {[
              { href: "/company/maker-salary/", title: "メーカー年収ランキング", desc: "キーエンス・ディスコなど大手61社を一次データで比較" },
              { href: "/company/semiconductor-salary/", title: "半導体業界の年収ランキング", desc: "装置・デバイス9社を比較" },
              { href: "/company/it-consultant-salary/", title: "ITコンサル・SIer年収ランキング", desc: "NRI・ベイカレントなど大手10社を比較" },
              { href: "/company/game-salary/", title: "ゲーム会社の年収ランキング", desc: "任天堂系からセガサミーまで6社を比較" },
              { href: "/company/shosha-salary/", title: "総合商社の年収ランキング", desc: "7大商社と専門商社の9社を比較" },
              { href: "/company/kinyu-salary/", title: "金融業界の年収ランキング", desc: "メガバンク・証券・損保の8社を比較" },
              { href: "/company/kaiun-salary/", title: "海運会社の年収ランキング", desc: "日本郵船・商船三井・川崎汽船ほか5社を比較" },
              { href: "/company/butsuryu-salary/", title: "陸運・物流の年収ランキング", desc: "ヤマト・NIPPON EXPRESS・三菱倉庫ほか8社を比較" },
              { href: "/company/kuuun-salary/", title: "航空会社の年収ランキング", desc: "JAL・ANAほか4社を比較" },
              { href: "/company/tetsudo-salary/", title: "鉄道業界の年収ランキング", desc: "JR・大手私鉄・東京メトロの8社を比較" },
              { href: "/company/denryoku-gas-salary/", title: "電力・ガスの年収ランキング", desc: "大手電力・ガスの9社を比較" },
              { href: "/company/kensetsu-salary/", title: "建設ゼネコンの年収ランキング", desc: "大手・準大手ゼネコン9社を比較" },
              { href: "/company/kagaku-salary/", title: "化学業界の年収ランキング", desc: "総合化学・素材の9社を比較" },
              { href: "/company/seiyaku-salary/", title: "製薬業界の年収ランキング", desc: "大手製薬8社を比較" },
              { href: "/company/shokuhin-salary/", title: "食品・飲料業界の年収ランキング", desc: "大手食品・飲料の9社を比較" },
              { href: "/company/fudosan-salary/", title: "不動産デベロッパーの年収ランキング", desc: "三井不動産・三菱地所ほか7社を比較" },
              { href: "/company/iryokiki-salary/", title: "医療機器メーカーの年収ランキング", desc: "オリンパス・テルモほか7社を比較" },
              { href: "/company/keshohin-salary/", title: "化粧品・日用品メーカーの年収ランキング", desc: "花王・資生堂ほか8社を比較" },
              { href: "/company/saas-salary/", title: "SaaS企業の年収ランキング", desc: "Sansan・freeeほか7社を比較" },
              { href: "/company/jinzai-salary/", title: "人材業界の年収ランキング", desc: "リクルートHD・JACほか7社と事業会社を比較" },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="card-hover p-5 block bg-white">
                <h3 className="font-bold text-navy mb-1 text-sm">{c.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{c.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-center text-sm text-text-secondary mb-6">
            採用・働き方のガイド:
            <Link href="/company/ebisu-fudousan/" className="text-teal underline mx-2">恵比寿不動産の口コミ・評判（採用・働き方）</Link>
          </p>
          <div className="text-center">
            <Link href="/company/" className="btn-primary text-sm px-8 py-3">全{COMPANY_COUNT}社の企業別ガイド一覧を見る</Link>
          </div>
        </div>
      </section>

      {/* Specialized Agents */}
      <section id="specialized" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="section-title section-title--center"><span className="inline-block">特化型エージェントを</span><span className="inline-block">探す</span></h2>
        <p className="text-center text-text-secondary text-sm mb-8 -mt-4">
          職種・業界が決まっているなら、専門特化型エージェントの併用が有効です。
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { href: "/review/levtech/", slug: "levtech", title: "レバテックキャリア", tag: "ITエンジニア", desc: "IT・Web業界の大手特化型", official: "https://career.levtech.jp/", affiliate: null as string | null },
            { href: "/review/unison-career/", slug: "unison-career", title: "ユニゾンキャリア", tag: "ITエンジニア", desc: "厳選紹介型。経験者・未経験の両窓口", official: "https://unison-career.jp/", affiliate: null as string | null },
            { href: "/review/digireka/", slug: "digireka", title: "デジレカ", tag: "マーケティング", desc: "マーケ職特化。全員がマーケ経験者", official: "https://digireka.jp/", affiliate: null as string | null },
            { href: "/review/newma/", slug: "newma", title: "NewMA", tag: "コンサル・M&A", desc: "DX・戦略・AIコンサルとM&A領域特化", official: "https://newma.co.jp/", affiliate: null as string | null },
            { href: "/review/myvision/", slug: "myvision", title: "MyVision", tag: "コンサル", desc: "未経験8割。コンサル特化の選考対策", official: "https://my-vision.co.jp/", affiliate: null as string | null },
            { href: "/review/type-woman/", slug: "type-woman", title: "type女性の転職エージェント", tag: "女性", desc: "東証プライム上場CDC運営の女性特化型", official: "https://type.woman-agent.jp/", affiliate: null as string | null },
            { href: "/review/assign/", slug: "assign", title: "ASSIGN（アサイン）", tag: "20-30代ハイエンド", desc: "価値観からキャリアプランを設計", official: "https://assign-inc.com/", affiliate: null as string | null },
            { href: "/review/realme-career/", slug: "realme-career", title: "リアルミーキャリア", tag: "時短正社員", desc: "入社時から時短勤務できる正社員求人に特化", official: "https://www.realme-career.com/", affiliate: null as string | null, shot: "2026年9月30日" },
            { href: "/review/rework/", slug: "rework", title: "Re:WORKエージェント", tag: "未経験転職", desc: "未経験からの転職に特化した専門エージェント", official: "https://rework.nexly.co.jp/", affiliate: null as string | null, shot: "2026年9月30日" },
            { href: "/review/agent-navi/", slug: "agent-navi", title: "転職AGENT Navi", tag: "20代・既卒", desc: "相性でエージェントを紹介するマッチング型", official: "https://service.circus-group.jp/circus/agentnavi/", affiliate: null as string | null },
            { href: "/review/bizreach/", slug: "bizreach", title: "ビズリーチ", tag: "ハイクラス", desc: "スカウト型・年収600万円以上向け", official: "https://www.bizreach.jp/", affiliate: null as string | null },
            { href: "/review/jac/", slug: "jac", title: "JACリクルートメント", tag: "外資・グローバル", desc: "外資系・海外転職に強い", official: "https://www.jac-recruitment.jp/", affiliate: null as string | null },
          ].map((a) => (
            <div key={a.href} className="card-hover flex flex-col overflow-hidden">
              <Link href={a.href} className="block border-b border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/agent-ss/ss-${a.slug}.jpg`}
                  alt={`${a.title} 公式サイト`}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <span className="inline-block self-start text-[11px] font-bold text-teal bg-teal/10 rounded-full px-2.5 py-0.5 mb-2">{a.tag}</span>
                <h3 className="font-bold text-navy mb-1 text-sm">
                  <Link href={a.href} className="hover:text-teal transition-colors">{a.title}</Link>
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">{a.desc}</p>
                <div className="mt-auto pt-4 flex flex-wrap items-center gap-3">
                  <Link href={a.href} className="text-xs font-bold text-teal">詳細レビューを読む →</Link>
                  {a.affiliate && (
                    <a
                      href={a.affiliate}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="ml-auto btn-accent text-xs px-4 py-2"
                    >
                      公式サイトで無料登録
                      <span className="ml-1 text-[10px] font-normal opacity-80">PR</span>
                    </a>
                  )}
                </div>
                <p className="mt-3 text-[10px] text-text-muted">
                  画像引用: <a href={a.official} target="_blank" rel="nofollow noopener noreferrer" className="underline">{a.title} 公式サイト</a>（{a.shot ?? "2026年9月24日"}時点）
                </p>
              </div>
            </div>
          ))}
        </div>
        <h3 className="mt-10 mb-3 text-center font-bold text-navy text-sm">目的・職種別の口コミ・評判</h3>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {TOP_REVIEW_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-teal underline">{l.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 5 Steps */}
      <section className="bg-warm-gray py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="section-title section-title--center"><span className="inline-block">転職エージェントの選び方</span><span className="inline-block ml-[.35em]">5ステップ</span></h2>
          <div className="space-y-8">
            {[
              { step: 1, title: "転職の目的を明確にする", desc: "キャリアチェンジ、ワークライフバランス改善、待遇の見直しなど、転職の目的を明確にすることが重要です。目的によって最適なエージェントが変わります。", img: "/step-1-mokuteki.jpg", alt: "窓際の机でノートに向かい、転職の目的を考えている人" },
              { step: 2, title: "2〜3社のエージェントに登録する", desc: "1社だけでなく複数のエージェントに登録することで、求人の選択肢が広がり、担当者の比較もできます。", img: "/step-2-touroku.jpg", alt: "机の上のノートパソコンに手を置き、登録を進めている手元" },
              { step: 3, title: "キャリアアドバイザーとの面談", desc: "各エージェントのキャリアアドバイザーと面談し、自分の希望や経歴を伝えます。相性の良いアドバイザーを見つけることが重要です。", img: "/step-3-mendan.jpg", alt: "明るい面談スペースでテーブル越しに話す2人" },
              { step: 4, title: "求人を比較検討する", desc: "紹介された求人を比較し、自分の条件に合うものを厳選します。疑問点はアドバイザーに積極的に質問してください。", img: "/step-4-hikaku.jpg", alt: "机に広げた複数の書類を1枚ずつ見比べている手元" },
              { step: 5, title: "メインのエージェントを決める", desc: "面談や求人の質を比較した上で、メインで利用するエージェントを1〜2社に絞ることをおすすめします。サブとして他社も並行利用するのが効果的です。", img: "/step-5-kimeru.jpg", alt: "複数の書類から1枚だけを手元に引き寄せている様子" },
            ].map((s) => (
              <div key={s.step} className="sm:flex sm:gap-6 sm:items-start">
                <div className="mb-4 overflow-hidden rounded-lg sm:mb-0 sm:w-56 sm:shrink-0">
                  <img
                    src={s.img}
                    alt={s.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
                <div className="flex gap-5 items-start">
                  <span className="step-number">{s.step}</span>
                  <div>
                    <h3 className="font-bold text-navy text-lg">{s.title}</h3>
                    <p className="text-sm text-text-secondary mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section id="guides" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="section-title section-title--center"><span className="inline-block">転職エージェント</span><span className="inline-block">活用ガイド</span></h2>
        <p className="text-center text-text-secondary text-sm mb-8 -mt-4">
          登録から内定までの実務は、ステップ別ガイドにまとめています。
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {[
            { href: "/knowledge/how-to-choose/", title: "選び方 7つのポイント" },
            { href: "/knowledge/flow/", title: "使い方・流れ 8ステップ" },
            { href: "/knowledge/interview-prep/", title: "面談の準備・服装・流れ" },
            { href: "/knowledge/email-template/", title: "お礼メール例文13選" },
            { href: "/knowledge/resume/", title: "職務経歴書の書き方" },
            { href: "/knowledge/multiple/", title: "複数利用・掛け持ちのコツ" },
            { href: "/compare/agent-vs-site/", title: "エージェントvs転職サイト" },
            { href: "/compare/recruit-vs-doda/", title: "リクルートvs doda比較" },
            { href: "/compare/salary-up/", title: "年収アップ実績の比較" },
          ].map((g) => (
            <Link key={g.href} href={g.href} className="card-hover p-4 block text-center">
              <span className="text-sm font-bold text-navy">{g.title}</span>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <Link href="/knowledge/" className="btn-primary text-sm px-8 py-3">ガイド一覧を見る</Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="section-title section-title--center">よくある質問</h2>
        <div>
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
            転職エージェントへの無料登録
          </h2>
          <p className="text-white/70 mb-8 leading-relaxed">
            転職エージェントの利用は無料です。気になる転職エージェントに登録し、<br className="hidden sm:block" />
            キャリアアドバイザーに相談することをおすすめします。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/review/recruit-agent/" className="btn-accent text-lg px-8 py-4">
              リクルートエージェント詳細
            </Link>
            <Link href="/review/doda/" className="btn-primary bg-white/10 border border-white/20 text-lg px-8 py-4">
              doda 詳細
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
