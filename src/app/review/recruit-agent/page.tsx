import type { Metadata } from "next";
import Link from "next/link";
import { RECRUIT_JOBS } from "@/data/stats";
import Breadcrumb from "@/components/Breadcrumb";
import TcsCta from "@/components/TcsCta";
import { AGENTS } from "@/data/agents";
import AgentHero from "@/components/AgentHero";

export const metadata: Metadata = {
  alternates: { canonical: "/review/recruit-agent/" },
  title: "リクルートエージェントの評判・口コミは？公式の求人数・サポート期間とIT転職での使い方",
  description:
    "リクルートエージェントの評判・口コミを、口コミサイトの投稿と公式サイトの情報で確認しました。公式の求人数・サポート期間（約3か月が目安）、IT職種の求人の探し方、担当者が合わないときの対応をまとめています（2026年12月確認）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "リクルートエージェントの評判・口コミは？公式の求人数・サポート期間とIT転職での使い方",
    description: "リクルートエージェントの評判・口コミと、公式の求人数・サポート期間、IT転職での使い方をまとめています。",
  },
};

const faqData = [
  { q: "リクルートエージェントの評判は実際どうですか？口コミの傾向は？", a: "口コミサイト「コエテコキャリア」の投稿では、求人数の多さ、アプリの使いやすさ、書類添削を評価する内容が多い一方で、求人の精度や個別の面接対策は限定的だったという指摘もあります（2026年11月17日確認）。対応は担当者によって差があるため、面談で希望条件や連絡方法を具体的に伝えておくことをおすすめします。" },
  { q: "リクルートエージェントはITエンジニア転職に使えますか？ITの評判は？", a: "公式の求人検索では、IT職種の求人を勤務地・年収・「在宅勤務（リモートワーク）OK」などの条件で絞り込めます。技術領域に絞った相談を希望する場合は、IT特化のエージェントとの併用もご検討ください。" },
  { q: "リクルートエージェントの登録に費用はかかりますか？", a: "いいえ、求職者の登録・利用は無料です。公式サイトでは、転職者から料金を受け取っていないと説明しています。" },
  { q: "リクルートエージェントの面談はオンラインでも可能ですか？", a: "はい。公式サイトでは、最近はZoomでのオンライン面談や電話面談が基本になっていると案内しています（2026年12月24日確認）。" },
  { q: "「電話・メールがしつこい」という評判は本当ですか？", a: "連絡の頻度や手段は担当者によって異なります。連絡の多さが気になる場合は、面談の際に、希望する連絡手段（メール中心など）と時間帯を伝えておくことをおすすめします。" },
  { q: "非公開求人とは何ですか？", a: "非公開求人とは、一般の転職サイトには掲載されない求人のことです。企業が競合に採用情報を知られたくない場合や、重要ポジションの採用時に非公開で募集することがあります。リクルートエージェントでは多数の非公開求人を保有しています（件数は時期により変動するため、最新値は公式サイトをご確認ください）。" },
  { q: "リクルートエージェントはどんな業界・職種に強いですか？", a: "IT・通信、メーカー、商社、金融、コンサルティング、医療、建設など、幅広い業界の求人を取り扱っています。職種も営業、エンジニア、事務、企画、管理職など多岐にわたります。" },
  { q: "転職活動にどのくらいの期間がかかりますか？", a: "公式サイトでは、転職支援サービスの提供期間を、面談から転職先が決まるまでの約3か月を目安とすると案内しています。多くの方が約3か月程度で決定していることが理由の一つとされています。求人の状況などによって異なる場合があります（2026年12月24日確認）。" },
  { q: "リクルートエージェントを途中で退会できますか？", a: "はい、途中で退会できます。リクルートエージェントの公式サイトの記事では、転職エージェントは転職先が決まっても決まらなくても途中で退会でき、応募や入社をせずに退会しても違約金などは課せられないと説明しています。応募中の選考がある場合は、担当のキャリアアドバイザーに直接連絡するよう案内しています（2026年12月25日確認）。" },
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

export default function RecruitAgentReview() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "リクルートエージェント" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* Header */}
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="rank-badge rank-badge--1">1</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
              リクルートエージェントの評判・口コミは？公式の求人数・サポート期間とIT転職での使い方
            </h1>
          </div>
          <p className="text-text-secondary leading-relaxed">
            リクルートエージェントは、株式会社インディードリクルートパートナーズ（リクルートグループ）が運営する総合型の転職エージェントです。
            公式サイトの表示では公開求人が{RECRUIT_JOBS.publicCount}、非公開求人が{RECRUIT_JOBS.privateCount}で（{RECRUIT_JOBS.asOf}時点・採用予定数）、全国の幅広い業界・職種の転職をサポートしています。
            転職支援実績も豊富で、初めての転職から経験者のキャリアアップまで対応可能です。
          </p>
        </div>

        <AgentHero slug="recruit-agent" />


        {/* 結論ボックス（結論先出し） */}
        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>公開求人と非公開求人の両方を扱う総合型</strong>です。公開・非公開ともに豊富で、全年代・全国・幅広い業界をカバーします。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>サポート期間は約3か月が目安です</strong>（公式）。IT職種の求人も検索できます。技術領域に絞った相談を希望する場合は、IT特化エージェントとの併用もご検討ください。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>登録・利用は無料です</strong>。一体型の<Link href="/review/doda/" className="text-teal underline">doda</Link>や20代に強い<Link href="/review/mynavi/" className="text-teal underline">マイナビ転職エージェント</Link>と併用すると取りこぼしを減らせます。</span>
            </li>
          </ul>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "公開求人数（公式表示）", value: RECRUIT_JOBS.publicCount },
            { label: "サポート期間", value: "約3か月" },
            { label: "対応エリア", value: "全国" },
            { label: "求職者の利用料金", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* 基本データ */}
        <h2>リクルートエージェントの基本データ【2026年12月確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">株式会社インディードリクルートパートナーズ（2025年4月1日に株式会社リクルートから分割）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求人数</th><td className="px-3 py-2 border-b">公開 {RECRUIT_JOBS.publicCount}／非公開 {RECRUIT_JOBS.privateCount}（公式・{RECRUIT_JOBS.asOf}時点。表示件数は採用予定数）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">料金</th><td className="px-3 py-2 border-b">求職者は無料（公式サイトに「ご利用頂く転職者様からは一切料金を頂いておりません」と記載）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">対応年代</th><td className="px-3 py-2 border-b">総合型。公式サイトに第二新卒（社会人歴1〜3年）向けの案内と、20代・30代の転職成功事例を掲載しています</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">IT・エンジニア</th><td className="px-3 py-2 border-b">IT職種の求人ページ（r-agent.com/it_engineer/）があり、「在宅勤務（リモートワーク）OK」の条件で絞り込めます</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：リクルートエージェント公式（r-agent.com）。求人数（公開{RECRUIT_JOBS.publicCount}／非公開{RECRUIT_JOBS.privateCount}・{RECRUIT_JOBS.asOf}時点の表示）は{RECRUIT_JOBS.checkedAt}確認、運営会社は同サイトの「会社概要」リンク先（indeedrecruit-partners.co.jp/about/profile/）とサービス一覧（同 /service/）、その他の項目は2026年11月20日に公式サイトで確認しています。求人数は時期により変動します。</p>

        {/* IT・口コミ（検索意図対応） */}
        <TcsCta slug="recruit-agent" heading="リクルートエージェントの公式サイト" />

        <h2>第三者の口コミサイトでのリクルートエージェントの評判</h2>
        <div className="glass-card p-6 mb-4">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>コエテコキャリアのリクルートエージェントのページでは、口コミは33件、総合評価は5点満点中3.3です(★5が4件、★4が6件、★3が13件、★2が7件、★1が3件)。求人数の多さ、アプリの使いやすさ、書類添削を評価する内容が多い一方で、求人の精度や個別の面接対策は限定的だったという指摘もあります。</li>
            <li>コエテコキャリアは、無料登録・面談後の口コミ投稿にAmazonギフトカードを進呈するキャンペーンを案内しています。口コミは個人の体験にもとづく投稿です。</li>
          </ul>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://coeteco.jp/career/job_change/r-agent" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">コエテコキャリア「リクルートエージェントの評判・口コミ」</a>(GMOメディア株式会社運営・2026年11月17日確認)。</p>

        <h2>ITエンジニア転職でのリクルートエージェントの使い方</h2>
        <p>
          公式サイトでは、<a href="https://www.r-agent.com/it_engineer/" target="_blank" rel="noopener noreferrer" className="text-teal underline">IT職種の求人</a>を勤務地・年収・「在宅勤務（リモートワーク）OK」などの条件で検索できます。
          エンジニアの方が利用する場合は、面談で、使用してきた技術・担当した工程・応募したくない職種（保守・客先常駐など）を具体的に伝えておくと、紹介内容のずれを減らしやすくなります。
          技術領域に絞った相談を希望する場合は、<Link href="/review/levtech/" className="text-teal underline">レバテックキャリア</Link>などのIT特化エージェントとの併用もご検討ください。
        </p>

        <h2>担当者が合わないときの対応</h2>
        <p>
          担当者との相性が合わない場合に備えて、登録の前に、次の3点を決めておくことをおすすめします。
        </p>
        <ul>
          <li>連絡の手段と時間帯：面談の際に、メール中心にするか、電話を受けられる時間帯を伝えます。</li>
          <li>紹介の条件：年収・勤務地・職種のうち、譲れない条件を1つか2つに絞って伝えます。</li>
          <li>期間の見通し：公式サイトでは、サービスの提供期間は約3か月が目安と案内されています。長期で検討したい方は、面談で相談してください。</li>
        </ul>

        {/* 利用の流れ */}
        <h2>リクルートエージェント 利用の流れ 4ステップ</h2>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "無料登録", desc: "公式サイトから基本情報を入力して登録します。公式サイトでは、登録は約3分で完了すると案内しています（2026年12月25日確認）。" },
            { step: 2, title: "キャリアアドバイザーとの面談", desc: "専任のキャリアアドバイザーが、経歴・希望条件・キャリアプランをヒアリングします。電話・オンライン面談にも対応しています。" },
            { step: 3, title: "求人紹介・応募", desc: "面談内容をもとに、希望に合った求人を紹介します。非公開求人も含め、幅広い選択肢の中から応募先を決められます。履歴書・職務経歴書の添削もサポートしています。" },
            { step: 4, title: "面接・内定・入社", desc: "面接対策のほか、内定後は年収交渉、会社選定のアドバイス、入社日の調整などの支援があると公式サイトで案内しています（2026年12月25日確認）。" },
          ].map((s) => (
            <div key={s.step} className="flex gap-4 items-start">
              <span className="step-number text-base w-10 h-10">{s.step}</span>
              <div>
                <h3 className="font-bold text-navy">{s.title}</h3>
                <p className="text-sm text-text-secondary mt-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 得意な業界・職種 */}
        <h2>求人を探せる主な業界・職種</h2>
        <p>
          リクルートエージェントは、幅広い業界・職種の求人を扱う総合型の転職エージェントです。
          公式の求人検索には、次のような分野が用意されています。
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">主な業界</h3>
            <ul className="space-y-1 text-sm text-text-secondary">
              <li>IT・通信業界</li>
              <li>メーカー（機械・電気・化学）</li>
              <li>商社・流通</li>
              <li>金融・保険</li>
              <li>コンサルティング</li>
              <li>医療・ヘルスケア</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">主な職種</h3>
            <ul className="space-y-1 text-sm text-text-secondary">
              <li>営業・セールス</li>
              <li>ITエンジニア・Webエンジニア</li>
              <li>経理・財務・人事</li>
              <li>企画・マーケティング</li>
              <li>管理職・マネージャー</li>
              <li>事務・アシスタント</li>
            </ul>
          </div>
        </div>

        {/* メリット・デメリット */}
        <h2>メリット・デメリット</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-teal/5 rounded-2xl p-5 border border-teal/10">
            <h3 className="font-bold text-teal mb-3">メリット</h3>
            <ul className="space-y-2">
              {[
                "公開求人・非公開求人ともに件数が多く、選択肢を広げやすいです",
                "多数の非公開求人にアクセスできます",
                "公式の求人検索では、47都道府県すべてで勤務地を指定できます",
                "転職支援実績が豊富で安心感があります",
                "面談はZoomでのオンラインや電話が基本で、遠方からも利用できます（公式）",
                "書類添削・面接対策などサポートが充実しています",
              ].map((m, i) => (
                <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                  <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>{m}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-warm-gray rounded-2xl p-5 border border-border">
            <h3 className="font-bold text-navy-light mb-3">デメリット</h3>
            <ul className="space-y-2">
              {[
                "担当者の質にばらつきがある場合があります",
                "求人数が多く、取捨選択に手間がかかることがあります",
                "メールや連絡の頻度が高いと感じる場合があります",
                "ハイクラス特化ではないため、年収800万円以上の求人は専門エージェントに劣る場合があります",
              ].map((d, i) => (
                <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                  <span className="text-text-muted mt-0.5 flex-shrink-0">&#9651;</span>{d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* こんな方におすすめ */}
        <h2>リクルートエージェントをおすすめする方</h2>
        <ul>
          <li>できるだけ多くの求人から比較検討したい方</li>
          <li>初めて転職エージェントを利用する方</li>
          <li>地方での転職を考えている方</li>
          <li>幅広い業界・職種を検討している方</li>
          <li>非公開求人にアクセスしたい方</li>
        </ul>

        {/* FAQ */}
        <h2>リクルートエージェント よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">
            リクルートエージェントの無料登録について
          </h2>
          <p className="text-white/70 text-sm mb-6">
            公開求人と非公開求人の中から、キャリアの選択肢を検討できます。登録は無料です。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={AGENTS["recruit-agent"].official}
              className="btn-accent px-8 py-3"
              rel="noopener noreferrer nofollow"
              target="_blank"
            >
              無料で登録する（公式サイト）
            </a>
          </div>
        </div>

        <TcsCta slug="recruit-agent" heading="リクルートエージェントの公式サイト" />

        {/* Internal Links */}
        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">他のエージェントも比較する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/doda/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              doda（デューダ）の詳細
            </Link>
            <Link href="/review/mynavi/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              マイナビ転職エージェントの詳細
            </Link>
            <Link href="/review/levtech/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              レバテックキャリアの詳細
            </Link>
            <Link href="/review/bizreach/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ビズリーチの詳細
            </Link>
            <Link href="/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ランキングTOPへ
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
