import type { Metadata } from "next";
import Link from "next/link";
import { RECRUIT_JOBS } from "@/data/stats";
import Breadcrumb from "@/components/Breadcrumb";
import TcsCta from "@/components/TcsCta";
import { AGENTS } from "@/data/agents";
import AgentHero from "@/components/AgentHero";

export const metadata: Metadata = {
  alternates: { canonical: "/review/recruit-agent/" },
  title: "リクルートエージェントの評判・口コミは？みん評310件の集計とIT転職での声",
  description:
    "リクルートエージェントの口コミを、みん評の全310件で当サイトが集計しました。項目別の平均は求人数3.29、担当者1.52です。IT職の利用と読み取れる投稿の内容、公式の求人数・サポート期間、担当者が合わないときの対応をまとめています（2026年12月確認）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "リクルートエージェントの評判・口コミは？みん評310件の集計とIT転職での声",
    description: "みん評310件の項目別集計と、公式の求人数・サポート期間、IT転職での声をまとめています。",
  },
};

const faqData = [
  { q: "リクルートエージェントの評判は実際どうですか？口コミの傾向は？", a: "みん評に掲載された口コミ310件を当サイトで集計したところ、1点が184件、4点以上が23件でした（2026年12月24日取得）。項目別の平均は、求人数が3.29、担当者が1.52、サポートが1.45、紹介内容が1.55です。求人数への評価は比較的高く、担当者の対応と紹介内容への評価が低い傾向です。みん評は、サイトの性質上厳しい声が多くなると注記しています。" },
  { q: "リクルートエージェントはITエンジニア転職に使えますか？ITの評判は？", a: "公式の求人検索では、IT職種の求人を勤務地・年収・「在宅勤務（リモートワーク）OK」などの条件で絞り込めます。口コミについては、みん評310件のうち、IT職の利用と本文から読み取れる投稿は2件で、いずれも紹介された求人が希望と合わなかったという内容でした。件数が少ないため、ITの評判を判断できる量ではありません。技術領域に絞った相談を希望する場合は、IT特化のエージェントとの併用もご検討ください。" },
  { q: "リクルートエージェントの登録に費用はかかりますか？", a: "いいえ、求職者の登録・利用は無料です。公式サイトでは、転職者から料金を受け取っていないと説明しています。" },
  { q: "リクルートエージェントの面談はオンラインでも可能ですか？", a: "はい。公式サイトでは、最近はZoomでのオンライン面談や電話面談が基本になっていると案内しています（2026年12月24日確認）。" },
  { q: "「電話・メールがしつこい」という評判は本当ですか？", a: "みん評310件のうち、本文に「しつこ（い・く）」の語を含む投稿は12件でした（当サイト集計・2026年12月24日）。連絡の多さに不満を持つ方がいる一方、連絡が来ない・遅いという投稿もあり、担当者によって差があります。面談の際に、希望する連絡手段と時間帯を伝えておくことをおすすめします。" },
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
              リクルートエージェントの評判・口コミは？みん評310件の集計とIT転職での声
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
              <span><strong>みん評310件の項目別平均は、求人数3.29に対して担当者は1.52です</strong>（当サイト集計・2026年12月24日）。求人の多さは評価される一方、担当者の対応と紹介内容への不満が多く見られます。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>サポート期間は約3か月が目安です</strong>（公式）。IT職種の求人も検索できますが、IT職の利用と読み取れる口コミは2件のみのため、IT特化エージェントとの併用もご検討ください。</span>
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
            { label: "みん評の口コミ件数", value: "310件" },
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

        <h2>みん評310件の集計で見るリクルートエージェントの評判・口コミ</h2>
        <p>
          口コミサイト「みん評」に掲載されているリクルートエージェントの口コミ310件を、当サイトで全件確認し、評点と項目別の点数を集計しました（2026年12月24日取得）。
          <strong>求人数の平均は3.29ですが、担当者・サポート・紹介内容はいずれも1点台</strong>です。求人の多さは評価されている一方、担当者の対応と、希望に合わない求人の紹介に不満が集まっています。
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="bg-gray-50 text-left px-3 py-2 border-b whitespace-nowrap">項目</th>
                <th className="bg-gray-50 text-right px-3 py-2 border-b whitespace-nowrap">全期間</th>
                <th className="bg-gray-50 text-right px-2 sm:px-3 py-2 border-b whitespace-nowrap">2018〜2022年</th>
                <th className="bg-gray-50 text-right px-2 sm:px-3 py-2 border-b whitespace-nowrap">2023〜2026年</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["求人数", "3.29（234件）", "3.38（133件）", "3.19（101件）"],
                ["担当者", "1.52（244件）", "1.60（136件）", "1.42（108件）"],
                ["サポート", "1.45（244件）", "1.54（136件）", "1.32（108件）"],
                ["紹介内容", "1.55（229件）", "1.60（131件）", "1.50（98件）"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((c, i) => (
                    <td key={i} className={`px-2 sm:px-3 py-2 border-b whitespace-nowrap ${i ? "text-right" : "font-bold"}`}>{i ? <>{c.split("（")[0]}<span className="block text-xs text-text-muted">（{c.split("（")[1]}</span></> : c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-6">
          ※5点満点です。かっこ内は、その項目に点数を付けた投稿の件数です。投稿日の表示がない22件は項目別の点数がなく、評点の内訳だけに含めています。みん評のページには評価3.20と、項目別に求人数3.47・担当者3.36などの値が表示されています。上の表は掲載された点数を当サイトで単純平均したもので、算出方法が異なります。
        </p>
        <div className="glass-card p-6 mb-4">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li><strong>評点の内訳</strong>：5点が10件、4点が13件、3点が23件、2点が55件、1点が184件、評点なしが25件です。2023年以降に投稿された135件では、4点以上は1件でした。</li>
            <li><strong>低い評価の内容</strong>：希望条件と合わない求人が多く届く、応募を急かされた、連絡が来ない・遅いという趣旨の投稿が多く見られます。</li>
            <li><strong>高い評価の内容</strong>：履歴書・職務経歴書の添削や面接練習を繰り返し受けて内定を得た、担当者を変更して状況が改善した、紹介される会社の数が多いという趣旨の投稿があります。</li>
            <li>コエテコキャリアのリクルートエージェントのページでは、口コミは33件、総合評価は5点満点中3.3です(★5が4件、★4が6件、★3が13件、★2が7件、★1が3件)。求人数の多さ、アプリの使いやすさ、書類添削を評価する内容が多い一方で、求人の精度や個別の面接対策は限定的だったという指摘もあります。</li>
            <li>みん評の同ページには[PR]の表示があります。みん評は、同サイトの性質上厳しい声が多くなり、低評価が多いことが必ずしも問題を示すものではないと注記しています。コエテコキャリアは、無料登録・面談後の口コミ投稿にAmazonギフトカードを進呈するキャンペーンを案内しています。いずれも個人の体験にもとづく投稿です。</li>
          </ul>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://minhyo.jp/r-agent" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">みん評「リクルートエージェントの口コミ・評判」</a>(株式会社マイスタースタジオ運営・2026年12月24日に全31ページを取得して集計)、<a href="https://coeteco.jp/career/job_change/r-agent" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">コエテコキャリア「リクルートエージェントの評判・口コミ」</a>(GMOメディア株式会社運営・2026年11月17日確認)。</p>

        <h2>ITエンジニア転職でのリクルートエージェントの評判</h2>
        <p>
          みん評の310件のうち、<strong>IT職の利用と本文から読み取れる投稿は2件</strong>でした。IT業界からIT業界への転職で希望条件に合わない求人が多く届いたという投稿（2022年11月・1点）と、監視系ミドルソフトの構築リーダーを希望したところ工場のシステム保守の求人を紹介されたという投稿（2026年11月・2点。投稿者は仕事の内容を一部変えて書いていると注記）です。
          件数が少ないため、この2件だけでITエンジニアの評判を判断することはできません。
        </p>
        <p>
          公式サイトでは、<a href="https://www.r-agent.com/it_engineer/" target="_blank" rel="noopener noreferrer" className="text-teal underline">IT職種の求人</a>を勤務地・年収・「在宅勤務（リモートワーク）OK」などの条件で検索できます。
          エンジニアの方が利用する場合は、面談で、使用してきた技術・担当した工程・応募したくない職種（保守・客先常駐など）を具体的に伝えておくと、紹介内容のずれを減らしやすくなります。
          技術領域に絞った相談を希望する場合は、<Link href="/review/levtech/" className="text-teal underline">レバテックキャリア</Link>などのIT特化エージェントとの併用もご検討ください。
        </p>

        <h2>担当者が合わないときの対応</h2>
        <p>
          みん評では、担当者を変更して状況が改善したという投稿がある一方、連絡の多さや少なさへの不満も見られます。
          登録の前に、次の3点を決めておくことをおすすめします。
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
