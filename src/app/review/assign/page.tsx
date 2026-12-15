import type { Metadata } from "next";
import Link from "next/link";
import FelmatCta from "@/components/FelmatCta";
import Breadcrumb from "@/components/Breadcrumb";
import AgentHero from "@/components/AgentHero";

export const metadata: Metadata = {
  alternates: { canonical: "/review/assign/" },
  title:
    "アサイン(ASSIGN)の評判・口コミ｜第三者の口コミ6件の内容と面談の流れ【2026年】",
  description:
    "アサイン(ASSIGN AGENT)の評判を、コエテコキャリアの口コミ6件(平均3.4点)の内容と公式サイトの確認結果で整理しています。キャリアプランの提案を評価する声と、紹介先の偏りを気にする声、初回面談30分〜1時間からの流れ、対象年代、料金を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title:
      "アサイン(ASSIGN)の評判・口コミ｜第三者の口コミ6件の内容と面談の流れ【2026年】",
    description:
      "ASSIGN AGENT(アサイン)は、初回面談では求人を紹介せず、価値観を軸にキャリアプランを設計するサービスです。若手ハイエンド向けキャリア支援の特徴と向いている人を解説します。",
  },
};

const faqData = [
  {
    q: "アサイン(ASSIGN)の評判・口コミはどうですか？",
    a: "コエテコキャリアには「アサイン」と「ASSIGN AGENT」の2ページに計6件の口コミがあり、評点の単純平均は5点満点中3.4です(2026年12月15日取得・当サイト集計)。キャリアプランや将来像の提案を挙げる声が3件ある一方、特定の会社を強く薦められた、紹介された4社で内定が出ずに終了したという声もあります。件数が少ないため、面談で求人を薦める理由や追加紹介の有無をご確認ください。",
  },
  {
    q: "アサイン(ASSIGN AGENT)の初回面談では何をしますか？求人は紹介されますか？",
    a: "ASSIGN AGENTの初回面談では求人紹介は行われません。これまでの経験・大切にしたい価値観・目指す将来像のヒアリングに時間を使い、そのうえでキャリアプランを提案し、本人が納得してから案件選定に進む流れです。「まず求人ありき」ではなく「まずキャリアプランありき」で進めたい方に合った設計になっています。",
  },
  {
    q: "アサインの利用に費用はかかりますか？",
    a: "求職者は無料で利用できます。ASSIGN AGENTは有料職業紹介事業(許可番号 13-ユ-308560)として運営されており、企業側の成功報酬モデルが標準です。職業安定法により、求職者から手数料を徴収することは原則禁止されています。",
  },
  {
    q: "アサインはどんな人が対象ですか？",
    a: "20代〜30代前半の若手ハイエンド層が中心です。職種としてはITエンジニア・営業・経理・コンサルティング経験者などが中心とされています。公式サイトでは30代〜40代を担当する「ミドル支援事業」の責任者も紹介されています(2026年12月15日確認)。35歳を超える方や、未経験からの転職を希望する方は、求人数の多い総合型エージェントとの併用をおすすめします。",
  },
  {
    q: "コンサル業界志望でなくても利用できますか？",
    a: "利用できます。創業メンバーは全員コンサルティングファーム出身ですが、他のメンバーにはIBM・リクルート・野村證券・グローバルメーカー出身者などもおり、コンサル業界に限らずキャリア支援を行っています。ただし対象は若手ハイエンド層が中心のため、経歴によっては他エージェントとの併用が有効です。",
  },
  {
    q: "選考対策はどのように行われますか？",
    a: "DiSC認定資格に基づく行動特性分析をもとに、一人ひとりに合わせたオーダーメイドの選考対策資料を作成し、模擬面接を複数回実施するとされています。テンプレート的な対策ではなく、本人の行動特性に沿った準備を重ねたい方に向いた進め方です。",
  },
  {
    q: "アサインはどんな人に向いていますか？",
    a: "「求人を紹介されるより先に、自分の価値観やキャリアの方向性を整理したい」という20代〜30代前半の方に向いています。転職ありきではなくキャリア支援として伴走してもらえるため、転職すべきかどうかの段階から相談したい方にも適しています。逆に、今すぐ大量の求人を比較したい方や未経験転職の方は、リクルートエージェントやdodaなど総合型の併用が現実的です。",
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

export default function AssignReview() {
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
          { name: "アサイン(ASSIGN)の評判・特徴" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* Header */}
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            アサイン(ASSIGN)の評判・口コミ｜第三者の口コミ6件の内容と面談の流れ
          </h1>
          <p className="text-text-secondary leading-relaxed">
            ASSIGN AGENT(アサイン)は、株式会社アサインが運営する20代〜30代前半の若手ハイエンド層向け転職エージェントです。
            最大の特徴は、<strong>初回面談で求人紹介をしない</strong>点です。経験・価値観・目指す将来像を丁寧にヒアリングし、
            価値観を軸にしたキャリアプランを提案したうえで、本人が納得してから案件選定に進みます。
            第三者の口コミサイトの口コミは6件・平均3.4点で、キャリアプランの提案を評価する声と、
            紹介先の偏りや不合格後の支援を気にする声の両方があります（2026年12月15日確認）。
          </p>
        </div>

        <AgentHero slug="assign" />


        {/* 結論ボックス（結論先出し） */}
        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>初回面談で求人を紹介しない伴走型のサービスです</strong>。まず経験・価値観・将来像を聞き、納得してから案件選定に進む「キャリア支援」スタイルです。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>価値観を軸にしたキャリアプラン設計が中心です</strong>。転職ありきではなく、キャリアの方向性を描くことから支援が始まります。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>対象は20代〜30代前半の経験者</strong>(若手ハイエンド層)です。ITエンジニア・営業・経理・コンサル経験者が中心です。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の利用は無料です</strong>。有料職業紹介(企業側成功報酬モデル)の許可を受けた正規事業者です。</span>
            </li>
          </ul>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "対象年代", value: "20代〜30代前半" },
            { label: "サービス形態", value: "エージェント型" },
            { label: "料金", value: "無料" },
            { label: "支援スタイル", value: "キャリア支援型" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* 基本データ */}
        <h2>アサイン(ASSIGN AGENT)の基本データ【2026年12月時点】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">ASSIGN AGENT(アサイン)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社</th><td className="px-3 py-2 border-b">株式会社アサイン(代表：小瀬村卓実)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">設立</th><td className="px-3 py-2 border-b">2016年12月27日(資本金1,000万円・従業員数250人)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">所在地</th><td className="px-3 py-2 border-b">東京本社：東京都千代田区霞が関3丁目2-5／大阪支社：大阪府大阪市北区梅田3丁目2-123</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">許可番号</th><td className="px-3 py-2 border-b">有料職業紹介事業 13-ユ-308560</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">対象</th><td className="px-3 py-2 border-b">20代〜30代前半の若手ハイエンド層(ITエンジニア・営業・経理・コンサル経験者が中心)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">料金</th><td className="px-3 py-2 border-b">求職者は無料(企業側成功報酬モデルが標準)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">特徴</th><td className="px-3 py-2 border-b">初回面談は求人紹介なし・価値観を軸としたキャリアプラン提案・DiSC認定資格に基づくオーダーメイド選考対策</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">公表実績</th><td className="px-3 py-2 border-b">キャリアプランの累計提供実績57,543人・登録者数100万人突破(いずれも同社公表)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">関連事業</th><td className="px-3 py-2 border-b">ASSIGN(転職サイト)／ASSIGN AGENT／ASSIGN新卒／ASSIGN ACADEMY(コーチング)／ASSIGN MEDIA</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">面談形式</th><td className="px-3 py-2 border-b">初回30分〜1時間・二回目1時間。公式のサービス案内にはオンライン・来社の区別の記載がないため、予約時にご確認ください</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：株式会社アサイン公式「企業概要」「エージェント」(会社名・設立・資本金・従業員数・所在地・面談時間・累計提供実績は2026年12月15日確認、許可番号・選考対策の認定資格などその他の項目は2026年7月20日確認)。</p>

        {/* 3大特徴 */}
        <h2>アサインの3大特徴「転職支援ではなくキャリア支援」</h2>
        <p>
          ASSIGN AGENTが多くの転職エージェントと異なるのは、支援の起点が「求人」ではなく<strong>「キャリアプラン」</strong>にあることです。
          公式・提携プログラム資料で示されている特徴は次の3点です。
        </p>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">1. 初回面談では求人を紹介しない</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              初回面談は求人票を並べる場ではなく、これまでの経験・大切にしたい価値観・目指す将来像を聞く時間に充てられます。
              そのうえで<strong>価値観を軸にしたキャリアプランを提案</strong>し、本人が納得してから初めて案件選定に進みます。
              「転職すべきかどうか」から相談できる、キャリア支援としての設計です。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">2. 創業メンバー全員がコンサルティングファーム出身</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              創業メンバーは全員がコンサルティングファーム出身です。その他のメンバーにも
              IBM・リクルート・野村證券・グローバルメーカー出身者などが在籍しています。
              構造的に物事を整理するコンサル的な思考法が、キャリアプランのアドバイスに活きているのが特徴です。
            </p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-1">3. DiSC認定資格に基づくオーダーメイド選考対策</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              DiSC認定資格に基づく行動特性分析を用いて、一人ひとりに合わせた<strong>オーダーメイドの選考対策資料</strong>を作成します。
              模擬面接も複数回実施されます。汎用的な面接テクニックではなく、
              自分の行動特性を踏まえた選考準備を重ねられる点が強みです。
            </p>
          </div>
        </div>

        {/* 受賞歴 */}
        <h2>アサインの受賞歴(いずれも同社公称)</h2>
        <p>
          株式会社アサインは、以下の受賞歴・実績を公称しています。
          受賞歴は同社の公表情報の範囲で紹介します。第三者の口コミサイトでの評価は、次の節に取得日とあわせて掲載しています。2025年・2026年の受賞は2026年12月15日、2021年以前の受賞は2026年7月20日に確認しました。
        </p>
        <ul className="mb-8">
          <li>2025年・2026年 JAPAN HEADHUNTER AWARDS 会員満足度部門MVP(所属エージェント1名の受賞・公称)</li>
          <li>2026年 EYストラテジー・アンド・コンサルティング Most Successful Placement Agency部門 最優秀企業賞(公称)</li>
          <li>2025年・2026年 ベイカレント・コンサルティング MOST VALUABLE AGENT(公称)</li>
          <li>2025年 ノースサンド RECRUITER AWARDS キャリア採用部門 第一位(公称)</li>
          <li>2021年 Bizreach 全部門総合MVP(公称)</li>
          <li>2020年 Bizreach コンサルティング部門MVP(公称)</li>
          <li>外資系転職Liiga 転職支援実績No.1(公称)</li>
          <li>マイナビ Matching of The Year 2019(公称)</li>
        </ul>

        <h2 id="reviews">アサイン(ASSIGN)の口コミ6件の内容（第三者の口コミサイト）</h2>
        <p>
          口コミサイト「コエテコキャリア」（GMOメディア株式会社運営）には、「アサイン（ASSIGN）」と「ASSIGN AGENT（アサインエージェント）」の2つのページがあり、
          2026年12月15日時点で2件（総合3.3）と4件（総合3.5）、あわせて6件の口コミが掲載されています。6件の評点を当サイトで単純平均すると5点満点中3.4です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr className="bg-gray-50 text-left"><th className="px-3 py-2 border-b whitespace-nowrap">投稿者</th><th className="px-3 py-2 border-b whitespace-nowrap">評点</th><th className="px-3 py-2 border-b">触れている点（当サイトの要約）</th></tr></thead>
            <tbody>
              {[
                ["20代・金融", "4.0", "転職の必要性から、将来像や過去の経験を踏まえて助言を受けられた"],
                ["30代・サービス", "4.0", "転職後のキャリアパスを見据えた支援と、個別に作成されたキャリアシートを評価"],
                ["30代・IT／メディア", "3.5", "おおむね満足。経歴や希望条件に合わせた具体的な説明がもう少し欲しかった"],
                ["30代・IT／メディア", "3.5", "キャリアプランの提案に重点があり、人を選ぶサービスという印象"],
                ["20代・IT／メディア", "3.0", "特定の会社を強く薦められ、自分のキャリアを考えた提案なのか疑問が残った"],
                ["20代・IT／メディア", "2.5", "面接前の対策には満足。紹介された4社で内定が出ずに終了し、面接後の改善が十分でなかった"],
              ].map(([a, b, c], i) => (
                <tr key={i}><td className="px-3 py-2 border-b whitespace-nowrap">{a}</td><td className="px-3 py-2 border-b">{b}</td><td className="px-3 py-2 border-b">{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          キャリアプランや将来像の提案に触れた口コミは6件中3件で、公式サイトが掲げる「転職支援ではなく、キャリア支援を」という方針と重なります。
          一方、評点3.0以下の2件は、紹介先の偏りや、不合格が続いた後の支援に触れています。
          面談では、<strong>その求人を薦める理由</strong>と、<strong>選考に通らなかった場合に追加の紹介があるか</strong>をご確認ください。
        </p>
        <p>
          ASSIGN AGENTのページの項目別評価（4件）は、アドバイザー3.6、面接対策3.5、求人の充実度3.4、書類対策3.3です。
        </p>
        <p className="text-xs text-text-muted mb-8">出典：コエテコキャリア<a href="https://coeteco.jp/career/job_change/assign" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">「アサイン（ASSIGN）の評判・口コミ」</a>・<a href="https://coeteco.jp/career/job_change/assign-agent" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">「ASSIGN AGENT（アサインエージェント）の評判・口コミ」</a>(いずれも2026年12月15日取得)。一覧に表示されている範囲を当サイトで要約したもので、本文の転載は行っていません。件数が少ないため、サービス全体の傾向を示すものではありません。同サイトは口コミの投稿者にAmazonギフトカードを進呈するキャンペーンを案内しています。</p>

        <h2>アサインの面談から内定までの流れ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                ["1. 申し込み", "公式サイトから予約します。担当者の一覧から指名して予約することもできます"],
                ["2. 初回キャリア面談（30分〜1時間）", "転職の要望と現在の業務内容を整理し、キャリアの方針の提案を受けます"],
                ["3. キャリアプランの送付", "個別に作成されたキャリアプランの資料が届きます"],
                ["4. 二回目キャリア面談（1時間）", "キャリアプランを受け取った後の2回目の面談です"],
                ["5. 選考対策・面接対策（各1時間）", "個別の選考対策資料をもとに、平均3回以上の面接対策を行うと案内されています"],
                ["6. 選考・内定", "担当者が求職者と企業の双方と直接やり取りする「両面型」です"],
                ["7. 入社後", "希望に応じて3ヶ月ごとの定期キャリア面談があります"],
              ].map(([a, b]) => (
                <tr key={a}><th className="bg-gray-50 text-left px-3 py-2 border-b w-56">{a}</th><td className="px-3 py-2 border-b">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://assign-inc.com/agent/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">ASSIGN AGENT公式サイト</a>(2026年12月15日確認)。公式の8段階の案内と支援内容の説明を、当サイトで7段階にまとめています。</p>

        {/* 向いている人・向いていない人 */}
        <h2>アサインが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">アサインが向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>20代〜30代前半で、ITエンジニア・営業・経理・コンサルなどの実務経験がある方</li>
              <li>求人を見る前に、自分の価値観やキャリアの方向性を整理したい方</li>
              <li>「転職すべきかどうか」の段階から伴走してほしい方</li>
              <li>行動特性分析に基づく個別の選考対策・模擬面接を重ねたい方</li>
              <li>コンサル的な思考でキャリアプランのアドバイスを受けたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>35歳を超える方は、希望に合う求人があるかを予約時にご確認ください(対象は20代〜30代前半が中心ですが、公式サイトでは30代〜40代を担当する「ミドル支援事業」の責任者も紹介されています)</li>
              <li>未経験からの転職を希望する方には、未経験向けサービスの利用をおすすめします</li>
              <li>できるだけ多くの求人を比較検討したい方 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>や<Link href="/review/doda/" className="text-teal underline">doda</Link>の併用をおすすめします</li>
              <li>マーケティング職特化の支援を受けたい方 →<Link href="/review/digireka/" className="text-teal underline">デジレカ</Link>が候補です</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          転職エージェントは1社に絞る必要はなく、<strong>2〜3社の併用が一般的</strong>です。
          アサインでキャリアプランを整理しつつ、求人数の多い総合型エージェントを組み合わせると、
          方向性の納得感と求人の網羅性を両立しやすくなります。
          コンサル業界を検討している方は<Link href="/company/it-consultant-salary/" className="text-teal underline">ITコンサルタントの年収・キャリアの解説記事</Link>も参考にしてください。
        </p>

        {/* FAQ */}
        <h2>アサイン(ASSIGN) よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        {/* まとめ */}
        <h2>まとめ：求人よりも先にキャリアプランを相談したい方に適したサービス</h2>
        <p>
          ASSIGN AGENT(アサイン)は、初回面談で求人を紹介せず、経験・価値観・目指す将来像から
          キャリアプランを描くことを起点にした<strong>「転職支援ではなくキャリア支援」</strong>のサービスです。
          創業メンバー全員がコンサルティングファーム出身で、DiSC認定資格に基づくオーダーメイドの選考対策も受けられます。
          対象は20代〜30代前半の若手ハイエンド層が中心のため、該当する方は無料相談から、
          該当しない方は総合型エージェントとの併用から始めるのが現実的です。
        </p>

        {/* CTA */}
        <FelmatCta slug="assign" heading="アサイン公式サイトで無料相談を申し込む" />
        {/* ※アフィリエイト提携承認後に計測リンクへ差し替え予定。現在は公式サイトへの通常リンク */}
        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">
            アサインの無料相談について
          </h2>
          <p className="text-white/70 text-sm mb-6">
            初回面談では求人紹介ではなく、経験・価値観・将来像のヒアリングを行います。利用は無料です。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://assign-inc.com/"
              className="btn-accent px-8 py-3"
              rel="noopener noreferrer nofollow"
              target="_blank"
            >
              無料で相談する（公式サイト）
            </a>
          </div>
        </div>

        {/* Internal Links */}
        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">アサインを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/digireka/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              デジレカ(マーケ特化)の詳細
            </Link>
            <Link href="/review/recruit-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リクルートエージェントの詳細
            </Link>
            <Link href="/review/doda/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              dodaの詳細
            </Link>
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ITコンサルタントの年収解説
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
