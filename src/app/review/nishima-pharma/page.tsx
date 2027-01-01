import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AgentHero from "@/components/AgentHero";
import FelmatCta from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "にしまファーマの口コミ・評判｜支援実績の公式データと求人の職種別件数",
  description: "にしまファーマ（医療業界向けの転職エージェント）の口コミ・評判の確認状況、公式サイト掲載の利用者の声27件の要約、年収が上がった方52.0%などの支援実績、公式の求人検索996件の職種別件数をまとめています（公式2027年1月確認）。利用は無料です。",
  alternates: { canonical: "/review/nishima-pharma/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "にしまファーマの口コミ・評判｜支援実績の公式データと求人の職種別件数",
    description: "にしまファーマ（医療業界向けの転職エージェント）の口コミ・評判の確認状況、公式サイト掲載の利用者の声27件の要約、年収が上がった方52.0%などの支援実績、公式の求人検索996件の職種別件数をまとめています（公式2027年1月確認）。利用は無料です。",
  },
};

const faqData = [
  {
    "q": "にしまファーマの口コミ・評判はどこで確認できますか？",
    "a": "公式サイトの「利用者の声」に、転職した方の事例が27件掲載されています(2027年1月1日確認)。運営会社が取材した成功事例のため、第三者の口コミとは分けてご覧ください。第三者のサイトでは「OpenAgent」に評判のページがありますが、当サイトでは内容を確認できていません。勤務先としての社員クチコミ(OpenWorkなど)は、転職支援の評判とは別のものです。"
  },
  {
    "q": "転職が決まるまでの期間はどのくらいですか？",
    "a": "公式サイトのよくある質問では、個人差があるとしたうえで1か月〜3か月程度を目安とし、状況によっては1〜2週間で終わる場合もあると案内しています(2027年1月1日確認)。"
  },
  {
    "q": "にしまファーマの利用に費用はかかりますか？",
    "a": "求職者の利用は無料です。採用企業側が報酬を負担する人材紹介の標準モデルです。"
  },
  {
    "q": "医療業界未経験でも相談できますか？",
    "a": "相談できます。公式サイトのよくある質問では、未経験からMRやCRAを目指す場合の進め方を案内しており、看護師やMRから未経験でCRAへ転職した支援事例も紹介しています(2027年1月1日確認)。年齢制限は設けていません。"
  },
  {
    "q": "どんな職種の求人がありますか？",
    "a": "公式サイトの求人検索には、2027年1月1日時点で996件の求人が掲載されています。職種別では、ITエンジニア・PMが200件、事業企画・マーケティングが181件、医療機器・医療IT営業が136件、CRC(治験コーディネーター)が100件、CRA・臨床開発・薬事が71件、MR・医薬品営業が54件です。複数の職種で検索される求人があるため、合計は996件と一致しません。掲載求人は随時入れ替わります。"
  },
  {
    "q": "転職した後のフォローはありますか？",
    "a": "公式サイトのよくある質問では、転職後の定期的な相談を通じて、中長期的にキャリア形成を支援すると案内しています(2027年1月1日確認)。"
  }
];

// 公式サイトの求人検索 https://nishimapharma.co.jp/jobs/ で職種を1つずつ指定した検索結果（2027年1月1日確認・全996件）
const jobTypes = [
  { type: "ITエンジニア・PM", count: "200件" },
  { type: "事業企画・マーケティング", count: "181件" },
  { type: "医療機器・医療IT営業", count: "136件" },
  { type: "コンサルタント", count: "114件" },
  { type: "管理部門(人事・経理)", count: "108件" },
  { type: "CRC(治験コーディネーター)", count: "100件" },
  { type: "研究開発・品質・製造", count: "73件" },
  { type: "CRA・臨床開発・薬事", count: "71件" },
  { type: "看護師・薬剤師など", count: "63件" },
  { type: "MR・医薬品営業", count: "54件" },
  { type: "学術・MSL", count: "24件" },
  { type: "キャリアアドバイザー", count: "18件" },
];

const supportSteps = [
  { step: "1. 無料転職相談の申し込み", note: "公式サイトのカレンダーから希望の日程を選びます。" },
  { step: "2. 転職相談", note: "専任のキャリアアドバイザーと相談し、キャリアロードマップを作成します。" },
  { step: "3. 求人の案内", note: "キャリアアドバイザーから求人の提案を受けます。" },
  { step: "4. 履歴書・職務経歴書の作成", note: "作成の助言と個別の添削を受けます。" },
  { step: "5. 面接対策", note: "面接練習は平均2〜5回です(回数には個人差があります)。" },
  { step: "6. 面接・7. 内定", note: "応募先の企業と面接を行います。" },
  { step: "8. オファー条件の交渉", note: "条件が提示される前に、にしまファーマが年収の交渉を行います。" },
  { step: "9. 転職", note: "転職後も、定期的な相談を受けられます。" },
];

const results = [
  { item: "転職後に年収が上がった方", value: "52.0%(うち99万円まで29.6%、100万〜199万円15.3%、200万円以上7.1%)" },
  { item: "現状維持", value: "10.2%" },
  { item: "年収が下がった方", value: "37.8%" },
  { item: "転職後の年収が500万円以上の方", value: "63.3%(500万円台が26.5%で最も多い)" },
  { item: "20〜30代の割合", value: "81.6%(25〜29歳が45.9%で最も多く、40歳以上は18.4%)" },
];

const reviewSources = [
  { site: "OpenAgent", note: "「にしまファーマの評判・口コミ」というページが検索結果に表示されます。自動アクセスの制限により本文と件数を確認できないため、当ページでは評価を掲載していません(2026年12月21日確認)。" },
  { site: "みん評・コエテコキャリア", note: "みん評のサイト内検索、コエテコキャリアのサービス一覧のいずれにも、にしまファーマのページは見つかりませんでした(2026年11月16日確認)。" },
  { site: "OpenWork", note: "掲載されているのは、にしまファーマで働く社員によるクチコミのページです。転職支援を利用した方の評判ではありません(2026年12月21日確認)。" },
  { site: "転職関連の紹介記事", note: "「評判・口コミ」を扱う記事が複数ありますが、利用者の投稿の出典や件数を確認できなかったため、口コミとしては扱っていません(2026年12月21日確認)。" },
];

const voiceDestinations = [
  { dest: "MR(コントラクトMRを含む)", count: 12, from: "看護師、薬剤師、管理栄養士、医薬品卸(MS)、医療機器ディーラー、IT営業、他社のMR、契約社員のコントラクトMRなど" },
  { dest: "ヘルステック企業", count: 7, from: "MR、薬剤師(病院勤務を含む)、製薬会社のマーケティング職、コンサルティング会社" },
  { dest: "医療機器(営業など)", count: 4, from: "MR、法人営業、金融営業、不動産営業" },
  { dest: "CRA(臨床開発モニター)", count: 2, from: "看護師、MR" },
  { dest: "CRC(治験コーディネーター)", count: 1, from: "臨床検査技師" },
  { dest: "MSL(コントラクトMSL)", count: 1, from: "製薬会社の支店学術" },
];

const voiceThemes = [
  { theme: "連絡・返信が早い、選考の進み具合をこまめに知らせてくれた", count: 13 },
  { theme: "書類の添削や模擬面接など、選考対策が役立った", count: 13 },
  { theme: "担当者が医療業界(MRなど)の出身で、業界の実情を聞けた", count: 8 },
  { theme: "自分の経験の強みや転職の方向性を一緒に整理してもらえた", count: 9 },
  { theme: "動画などで担当者の顔と名前が事前に分かり、安心できた", count: 4 },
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

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "にしまファーマの口コミ・評判" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            にしまファーマの口コミ・評判｜支援実績の公式データと求人の職種別件数
          </h1>
          <p className="text-text-secondary leading-relaxed">にしまファーマは、にしまファーマ株式会社が運営する医療業界向けの転職エージェントです。「医療業界出身の転職のプロが一人ひとりに寄り添う」ことを掲げ、医療業界内の転職に加えて、未経験から医療業界を目指す人の相談にも対応しています。公式サイトが公表している支援実績では、転職後に年収が上がった方が52.0%、下がった方が37.8%です。第三者による口コミは、内容を確認できたものがまだありません。当ページでは、公式サイトの利用者の声27件の要約と支援実績、求人検索のデータをもとに整理します。</p>
        </div>

        <AgentHero slug="nishima-pharma" />


        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>医療業界向けの転職エージェント</strong>です。医療業界出身のコンサルタントによる支援を公式に掲げています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>未経験から医療業界を目指す人の相談にも対応</strong>することを、公式サイトのよくある質問で案内しています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>公式サイトの求人検索には996件</strong>が掲載されています(2027年1月1日時点)。医療機器・医療IT営業136件、CRC100件、CRA・臨床開発・薬事71件、MR・医薬品営業54件のほか、ITエンジニアや事業企画の求人もあります。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>有料職業紹介事業許可番号(13-ユ-315534)を公式サイトで確認</strong>しています。利用は無料です。</span></li>
          </ul>
        </div>

        <h2>にしまファーマの支援実績(公式データ)【2027年1月1日確認】</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">公式サイトの「支援実績」に掲載されている割合です。対象の人数と集計期間は記載されていません。</p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">項目</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公表されている割合</th></tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.item}><td className="px-3 py-2 border-b">{r.item}</td><td className="px-3 py-2 border-b">{r.value}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">年収が上がった方は半数を超える一方、下がった方も3人に1人以上います。未経験の職種へ移る場合は、入社時の年収と、その後の昇給の見込みを面談でご確認ください。</p>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://nishimapharma.co.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">にしまファーマ公式サイト「支援実績」</a>(2027年1月1日確認)。</p>

        <h2>にしまファーマの基本データ【2027年1月1日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">にしまファーマ(医療業界向け転職エージェント)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">にしまファーマ株式会社</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">設立・代表者</th><td className="px-3 py-2 border-b">2023年5月22日設立・代表取締役 西 雅貴</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">所在地</th><td className="px-3 py-2 border-b">東京都豊島区池袋2-36-1 INFINITY IKEBUKURO 7F-22</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">取扱地域</th><td className="px-3 py-2 border-b">全国(海外の求人は取り扱いなし)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">相談の始め方</th><td className="px-3 py-2 border-b">公式サイトのカレンダーから相談の日程を選んで申し込み</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">特化領域</th><td className="px-3 py-2 border-b">医療業界の転職(業界内転職・未経験からの医療業界挑戦)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-315534</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サポート</th><td className="px-3 py-2 border-b">医療業界出身コンサルタントによる個別支援(書類の添削、平均2〜5回の面接練習、年収の交渉、転職後の定期的な相談)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">年齢制限</th><td className="px-3 py-2 border-b">なし</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">求職者は無料</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">nishimapharma.co.jp</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://nishimapharma.co.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">にしまファーマ公式サイト</a>(会社概要・よくある質問を含む。2027年1月1日確認)。当サイトでは口コミ・数値の創作は行っていません。</p>

        <h2>第三者の口コミ・評判の確認状況</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b whitespace-nowrap">掲載先</th><th className="bg-gray-50 text-left px-3 py-2 border-b">確認した内容</th></tr>
            </thead>
            <tbody>
              {reviewSources.map((r) => (
                <tr key={r.site}><td className="px-3 py-2 border-b">{r.site}</td><td className="px-3 py-2 border-b">{r.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">当サイトの以前の掲載では「第三者の口コミサイトに評判のページを確認できなかった」とご案内していましたが、2026年12月21日の検索でOpenAgentに評判のページがあることを確認したため、訂正しました。</p>

        <h2>にしまファーマの特徴(公式公表ベース)</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">医療業界出身コンサルタントの専門性</h3><p className="text-sm text-text-secondary leading-relaxed">公式サイトでは、コンサルタント全員が医療業界のバックグラウンドを持つと説明しています。2027年1月1日時点で紹介されているキャリアアドバイザーは5名で、いずれも前職として製薬会社またはCSO(医薬品の販売業務を受託する企業)が記載されています。代表の西 雅貴氏は塩野義製薬のMR出身です。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">未経験からの医療業界挑戦に対応</h3><p className="text-sm text-text-secondary leading-relaxed">よくある質問では、未経験からMRを目指す場合はCSOに所属するコントラクトMRから始める方法を案内しています。MRは20代〜30代前半が目安とされているため、年齢と希望職種を伝えたうえで相談すると確認が早く進みます。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">転職を決める前から相談できる</h3><p className="text-sm text-text-secondary leading-relaxed">公式サイトでは、すぐに転職したいわけではない方や、何が向いているか分からない方も相談できると案内しています。「無料でキャリア診断する」のボタンからは、相談の日程を選ぶカレンダーに進みます。</p></div>
        </div>

        <h2>求人の職種別件数【2027年1月1日確認】</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">公式サイトの求人検索には、2027年1月1日時点で996件の求人が掲載されています。職種を1つずつ指定して検索した件数は次のとおりです。よくある質問では、全国の求人を扱うこと、海外の求人は扱っていないこと、医療業界以外の求人も一部あることを案内しています。</p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">職種(公式の検索区分)</th><th className="bg-gray-50 text-left px-3 py-2 border-b whitespace-nowrap">検索結果</th></tr>
            </thead>
            <tbody>
              {jobTypes.map((j) => (
                <tr key={j.type}><td className="px-3 py-2 border-b">{j.type}</td><td className="px-3 py-2 border-b whitespace-nowrap">{j.count}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">12区分の合計は1,142件で、全体の996件を上回ります。複数の区分で検索される求人があるためとみられます。ITエンジニア・PMや事業企画など、MR・治験以外の求人も多いため、希望する職種で検索してから相談すると、対象になる求人を確認しやすくなります。</p>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">このほか、運営会社の別サイト「MR転職ラボ」にも93件の求人が掲載されています。2026年12月18日に当サイトがタイトルで分類したところ、MRが20件、CRA・臨床開発モニターが19件でした。</p>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://nishimapharma.co.jp/jobs/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">にしまファーマ公式サイト「求人一覧」</a>、<a href="https://mrtensyokulab.nishimapharma.co.jp/job-search/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">MR転職ラボ「求人」</a>(いずれも2027年1月1日に件数を確認)。掲載求人は随時入れ替わります。</p>

        <h2>相談から転職までの流れ</h2>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          {supportSteps.map((p) => (
            <li key={p.step}><strong>{p.step}</strong>：{p.note}</li>
          ))}
        </ul>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://nishimapharma.co.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">にしまファーマ公式サイト「転職までの支援内容」・よくある質問</a>(2027年1月1日確認)。</p>

        <h2>公式サイト掲載の利用者の声(第三者の口コミではありません)</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">にしまファーマの公式ブログには、転職した利用者へのインタビュー記事が「転職成功者の声」として27件掲載されています(2027年1月1日確認)。いずれも運営会社が取材・掲載した転職成功事例であり、第三者の口コミサイトの評価ではありません。当サイトで27件の本文を読み(25件は2026年12月18日、その後に加わった2件は2027年1月1日)、転職先の職種と、支援について述べている内容を分類しました。発言の引用や改変はせず、当サイトで要約しています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">転職先</th><th className="bg-gray-50 text-left px-3 py-2 border-b whitespace-nowrap">件数</th><th className="bg-gray-50 text-left px-3 py-2 border-b">前職の例</th></tr>
            </thead>
            <tbody>
              {voiceDestinations.map((v) => (
                <tr key={v.dest}><td className="px-3 py-2 border-b">{v.dest}</td><td className="px-3 py-2 border-b whitespace-nowrap">{v.count}件</td><td className="px-3 py-2 border-b">{v.from}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">支援について述べている内容で多かったものは次のとおりです(1件が複数の項目に当てはまる場合があります)。</p>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-3">
          {voiceThemes.map((v) => (
            <li key={v.theme}>{v.theme}：{v.count}件</li>
          ))}
        </ul>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">掲載されているのは、運営会社が取材した、転職が決まった方の事例です。なお、公式サイトの「支援実績」では、年収が上がった方の割合を52.0%、下がった方の割合を37.8%と公表しています。年収の見込みは面談時に個別にご確認ください。</p>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://nishimapharma.co.jp/blog/category/interview/uservoice/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">にしまファーマ公式ブログ「転職成功者の声」</a>(全27件)、<a href="https://nishimapharma.co.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">にしまファーマ公式サイト「支援実績」</a>(いずれも2027年1月1日に件数と割合を確認)。分類と件数は当サイトが本文を読んで数えたもので、公式の集計ではありません。</p>

        <FelmatCta slug="nishima-pharma" heading="にしまファーマ公式サイトで無料相談する" note="医療業界特化の転職エージェントです。利用は無料です。" />

        <h2>にしまファーマが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>医療業界内でキャリアアップ転職したい人</li>
              <li>未経験から医療業界に挑戦したい人</li>
              <li>業界を深く理解した担当者に相談したい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>薬剤師免許を活かした調剤求人が中心の人 →<a href="/review/oshigoto-lab/" className="text-teal underline">お仕事ラボ</a>との比較をおすすめします</li>
              <li>医療以外も含めて広く見たい人 →総合型との併用をおすすめします</li>
            </ul>
          </div>
        </div>

        <FelmatCta slug="nishima-pharma" heading="にしまファーマ公式サイトで無料相談する" note="医療業界特化の転職エージェントです。利用は無料です。" />

        <h2>にしまファーマ よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>にしまファーマは、医療業界出身コンサルタントによる専門支援を掲げる医療特化エージェントです。業界内転職から未経験挑戦まで対応し、利用は無料です。医療系の転職では職種特化型(薬剤師・技師等)との併用で求人の幅を確保することをおすすめします。</p>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/oshigoto-lab/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              お仕事ラボ(薬剤師)の詳細
            </Link>
            <Link href="/review/pharma-staff/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ファルマスタッフ(薬剤師)の詳細
            </Link>
            <Link href="/review/shika-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              歯科医師求人ナビの詳細
            </Link>
            <Link href="/type/inexperienced/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              未経験向けエージェントまとめ
            </Link>
            <Link href="/knowledge/how-to-choose/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの選び方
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
