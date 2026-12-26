import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";

const TITLE = "CARINAR（キャリナー）の評判・口コミは？特徴・料金・対応領域を公式情報で確認【2026年11月】";

export const metadata: Metadata = {
  alternates: { canonical: "/review/carinar/" },
  title: TITLE,
  description:
    "CARINAR（キャリナー）は、相談したい転職エージェントを経歴・支援事例・動画から自分で選び、相談をリクエストできる転職サービスです。運営会社・許可番号・求職者の費用・対応領域・相談までの流れと、App Store・Googleマップの評価を整理しています（2026年11月27日確認）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "エージェント指名型の転職サービスCARINAR（キャリナー）について、運営会社・許可番号・費用・対応領域を公式情報と厚生労働省の登録情報で整理しています。",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  dateModified: "2026-12-27",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/carinar/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "CARINAR（キャリナー）とはどのようなサービスですか？",
    a: "相談したい転職エージェントを、アプリ上で経歴・支援事例・本人の動画を見て自分で選び、相談をリクエストする転職サービスです。エージェント本人がリクエストを承諾すると、チャットで日程を調整してオンラインで相談します。公式サイトは、一般的な転職エージェントでは担当者を選べない点との違いとして「経歴・実績・動画を見て、あなたが指名する」と案内しています（2026年11月27日確認）。",
  },
  {
    q: "CARINARの利用に費用はかかりますか？",
    a: "求職者の費用はかかりません。公式サイトのよくある質問では「登録・利用は無料です。エージェントへの相談、メッセージのやり取りにも費用はかかりません」と案内しています。利用規約第5条でも、個人ユーザーは本サービスを無償で利用でき、運営会社は採用企業やヘッドハンター（法人等ユーザー）から成功報酬を受け取ると定めています（2026年11月27日確認）。",
  },
  {
    q: "CARINARはどの会社が運営していますか？",
    a: "ヤマトヒューマンキャピタル株式会社（東京都千代田区平河町2-5-3 MIDORI.so NAGATACHO、代表取締役 堀江 大介氏）が運営しています。同社は有料職業紹介事業の許可（許可番号13-ユ-309116）を受けており、厚生労働省「人材サービス総合サイト」では許可年月日が平成30年（2018年）1月1日と登録されています（2026年11月27日確認）。",
  },
  {
    q: "どのような領域のエージェントに相談できますか？",
    a: "公式サイトのよくある質問では、M&A・投資銀行・PEファンド・VC・戦略/総合コンサル・スタートアップ経営幹部・ハイクラスセールス・AI/テックなどの領域を得意とするエージェントがいると案内しています。どのエージェントが在籍しているかは、アプリで確認する仕組みです（2026年11月27日確認）。",
  },
  {
    q: "相談をリクエストすれば必ず相談できますか？",
    a: "必ずとは限りません。App Storeのアプリ説明には「エージェントの状況やタイミングにより、すべてのリクエストにお応えできない場合があります」と記載されています。公式トップページでも「あなたが、担当を選ぶ。担当も、あなたを選ぶ。」と、エージェント側も相談を引き受けるかを判断する仕組みであることを示しています。複数のエージェントに同時にリクエストを送ることはできます。また、利用規約第3条では、会員登録は運営会社の審査・承認をもって完了すると定めています（2026年12月27日確認）。",
  },
  {
    q: "今の勤務先に知られずに利用できますか？",
    a: "公式サイトでは、特定の企業を指定してプロフィールを表示させない機能があり、会員登録後に設定できると案内しています（2026年11月27日確認）。",
  },
  {
    q: "すぐに転職するつもりがなくても相談できますか？",
    a: "公式サイトのよくある質問では、中長期でキャリアを考えるための相談や、市場価値を知るための相談でも構わないと案内しています（2026年11月27日確認）。",
  },
  {
    q: "CARINARの求人数や登録者数は公開されていますか？",
    a: "2026年12月27日時点で、公式サイトに求人数・登録者数・在籍エージェント数の記載は見当たりません。ただし、公式サイトではエージェント39名のプロフィールページが公開されていました（当サイト調べ）。当サイトでは、確認できない数値は掲載していません。客観的な指標として、運営会社が厚生労働省に登録している就職者数を本ページに掲載しています。",
  },
  {
    q: "CARINAR（キャリナー）の口コミ・評判はどうですか？",
    a: "2026年11月27日時点で確認できた利用者の評価は、App Storeのアプリ評価（平均4.6・9件。12月14日も同じ件数）と、運営会社ヤマトヒューマンキャピタルのGoogleマップの評価（4.6・143件）です。App Storeの本文付き投稿4件は、業界・企業の解説が情報収集に役立つ、動画が見やすいという内容で、エージェントへの相談結果に触れた投稿はありませんでした。Googleマップの投稿は運営会社の転職支援全体に対するもので、CARINAR経由の相談に限った評価ではありません。投稿数が少ないため、参考程度にとどめることをおすすめします。",
  },
  {
    q: "CARINARに登録したプロフィールは誰が見られますか？",
    a: "利用規約第14条では、個人ユーザーの個人情報は「本サービスを利用する全ての法人等ユーザー」（求人企業とヘッドハンター）に提供されると定めています。今の勤務先や関連会社に見られたくない場合は、公式サイトのよくある質問で案内されている、特定の企業を指定してプロフィールを表示させない機能を、会員登録後すぐに設定することをおすすめします（2026年12月14日確認）。",
  },
  {
    q: "CARINARは退会できますか？使わないと登録が消えることはありますか？",
    a: "利用規約第10条で、運営会社の定める退会手続により退会できると定めています。具体的な手順は、公式サイトのトップページと利用規約には記載されていません。また第9条では、運営会社からの連絡に一定期間返答がない場合や、最終の利用から一定期間利用がない場合に、事前の通知なく登録を抹消できると定めています。「一定期間」の長さは規約に書かれていません（2026年12月14日確認）。",
  },
];

// 公式トップ「支援事例」6件（2026-12-14確認）。年収は公式の表記どおり（自社掲載）
const cases = [
  { before: "日系投資銀行", after: "バンクオブアメリカ アソシエイト", age: "27歳", pay: "1,200万円 → 2,800万円", agentCo: "タイグロンパートナーズ株式会社" },
  { before: "中小人材紹介会社", after: "上場コンサル業界特化人材紹介会社 両面コンサルタント", age: "27歳", pay: "500万円 → 2,000万円", agentCo: "株式会社RtoR" },
  { before: "プルデンシャル生命", after: "急成長M&A仲介 M&Aアドバイザー", age: "30歳", pay: "600万円 → 1,500万円", agentCo: "ヤマトヒューマンキャピタル株式会社（運営会社）" },
  { before: "大手外資系コンサルファーム シニアマネージャー", after: "大手日系コンサルファーム シニアマネージャー", age: "39歳", pay: "1,900万円 → 2,700万円", agentCo: "株式会社FIKA Group" },
  { before: "メーカー", after: "大手M&A仲介 M&Aアドバイザー", age: "記載なし", pay: "800万円 → 1,500万円（インセンティブ含む）", agentCo: "株式会社Encore Partners" },
  { before: "株式会社ログラス", after: "Databricks Japan株式会社 アカウントエグゼクティブ（法人営業）", age: "30歳", pay: "880万円 → 1,470万円（OTE）", agentCo: "株式会社Opinio" },
];

// 公式トップに氏名と一言紹介が表示されたエージェント24名を、一言紹介の種類で当サイトが分類（2026-12-14確認）
const agentGroups = [
  { group: "コンサルティングファーム出身", count: 7, examples: "元デロイト トーマツ FA／元トヨタ・戦略コンサル／元Big4コンサル／元大手総合ファーム／元KPMGコンサルティング／元ベイカレント／元外資総合コンサル" },
  { group: "証券・投資銀行・M&A仲介出身", count: 4, examples: "元ゴールドマン・サックス／元野村證券（2名）／元M&A総合研究所" },
  { group: "人材会社出身", count: 4, examples: "元リクルート（2名）／リクルートMVP／元インテリジェンス" },
  { group: "事業会社出身", count: 3, examples: "元電通／元キーエンス／元セールスフォース" },
  { group: "前職ではなく実績・得意領域の表記", count: 6, examples: "支援実績No.1／FAS業界へ20名以上／不動産金融に強い／人材紹介歴25年／歴代売上1位／AI変革PJリーダー" },
];
const agentTotal = agentGroups.reduce((s, g) => s + g.count, 0);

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
  { year: "令和2年度", total: 62, muki: 62, leave: 1 },
  { year: "令和3年度", total: 71, muki: 71, leave: 1 },
  { year: "令和4年度", total: 83, muki: 83, leave: 2 },
  { year: "令和5年度", total: 145, muki: 145, leave: 6 },
  { year: "令和6年度", total: 248, muki: 248, leave: 14 },
  { year: "令和7年度", total: 478, muki: 478, leave: 42 },
];
const placementTotal = placements.reduce((s, p) => s + p.total, 0);

const MHLW_URL =
  "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB102030.do?screenId=GICB102030&action=detail&detkey_Detail=13-%E3%83%A6-309116%2C1+++++";
const OFFICIAL_URL = "https://carinar.com/";

export default function CarinarReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "CARINAR（キャリナー）" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            CARINAR（キャリナー）の評判・口コミは？特徴・料金・対応領域を公式情報で確認【2026年11月】
          </h1>
          <p className="text-xs text-text-muted mb-3">最終更新: 2026年12月27日（公式トップページの作り替えに合わせて出典を更新し、エージェント39名の所属を集計。利用規約・App Storeは12月27日に再確認。運営会社の会社概要・Googleマップ・厚生労働省「人材サービス総合サイト」は11月27日に確認）</p>
          <p className="text-text-secondary leading-relaxed">
            CARINAR（キャリナー）は、ヤマトヒューマンキャピタル株式会社が運営する転職サービスです。
            相談したい転職エージェントを、アプリ上で経歴・支援事例・本人の動画を見て自分で選び、相談をリクエストする仕組みです。
            本ページでは、運営会社・許可番号・求職者の費用・対応領域・相談までの流れを公式サイトと利用規約で確認し、厚生労働省に登録された運営会社の就職者数とあわせて整理しています。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">CARINARの概要</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>相談するエージェントを自分で選ぶ仕組みです</strong>。担当者が割り当てられる一般的な転職エージェントと異なり、経歴・支援事例・動画を見てリクエストを送ります。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>M&amp;A・投資銀行・PEファンド・VC・コンサル・スタートアップ経営幹部などが対象領域です</strong>。公式のよくある質問に記載があります。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>運営会社は厚生労働大臣の許可を受けた有料職業紹介事業者です</strong>。許可番号13-ユ-309116、許可年月日は平成30年（2018年）1月1日です。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の費用はかかりません</strong>。利用規約第5条で、個人ユーザーは無償で利用できると定めています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求人数・登録者数は公式サイトで公表されていません</strong>。当サイトでは、確認できない数値は掲載していません。</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "相談の方式", value: "エージェント指名" },
            { label: "運営会社の許可年月日", value: "2018年1月" },
            { label: "相談の方法", value: "オンライン" },
            { label: "求職者の費用", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="carinar" heading="CARINARの公式サイトで相談したいエージェントを探す" note="登録・利用は無料です（公式サイトのよくある質問・利用規約第5条より）。" />

        <h2>CARINARの基本データ【2026年11月27日確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">CARINAR（キャリナー）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社</th><td className="px-3 py-2 border-b">ヤマトヒューマンキャピタル株式会社（Yamato Human Capital, Inc.）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">代表者</th><td className="px-3 py-2 border-b">代表取締役 堀江 大介</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">所在地</th><td className="px-3 py-2 border-b">本社：〒102-0093 東京都千代田区平河町2-5-3 MIDORI.so NAGATACHO／福岡支社：福岡県福岡市博多区祇園町8-13 第一プリンスビル1F</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">資本金</th><td className="px-3 py-2 border-b">5,000万円</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">事業内容</th><td className="px-3 py-2 border-b">人材紹介業、転職エージェント業／ビジネス＆キャリア動画メディア「CARINAR」の運営</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-309116（許可年月日 平成30年1月1日）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">取扱職種・地域</th><td className="px-3 py-2 border-b">全職種／国内（法令上の取扱範囲）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">公式が案内する対象領域</th><td className="px-3 py-2 border-b">M&amp;A／投資銀行／PEファンド／VC／戦略・総合コンサル／スタートアップ経営幹部／ハイクラスセールス／AI・テック など</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">相談の方法</th><td className="px-3 py-2 border-b">アプリでエージェントを選んでリクエスト → 承諾後にチャットで日程調整 → オンラインで相談</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求職者の費用</th><td className="px-3 py-2 border-b">無料（登録・相談・メッセージのやり取りを含む）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">アプリ</th><td className="px-3 py-2 border-b">iOS（App Store）／Android（Google Play）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求人数・登録者数</th><td className="px-3 py-2 border-b">公式サイトに記載なし</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">問い合わせ先</th><td className="px-3 py-2 border-b">03-6820-4702（代表）／contact@yamatohc.co.jp</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">CARINAR公式サイト</a>・
          <a href="https://carinar.com/terms" className="underline">CARINAR利用規約</a>（2025年2月17日施行）・
          <a href="https://yamatohc.co.jp/company" className="underline">ヤマトヒューマンキャピタル株式会社「会社概要」</a>、
          許可年月日・取扱範囲は<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」</a>。いずれも2026年11月27日確認。
        </p>

        <h2>CARINARの仕組み：一般的な転職エージェントとの違い</h2>
        <p className="text-sm text-text-secondary mb-3">
          2026年11月27日時点の公式サイト（「WHY CARINAR」の節）では、既存の転職サービスとの違いを次のように説明していました。当サイトが公式の記載を整理したものです。この節は、2026年12月27日時点の公式トップページには掲載されていません。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">比べる項目</th>
                <th className="text-left px-3 py-2 border-b">一般的なサービス（公式の説明）</th>
                <th className="text-left px-3 py-2 border-b">CARINAR（公式の説明）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">担当者の決まり方</td><td className="px-3 py-2 border-b">転職エージェントに申し込むと、誰が担当になるかは選べない</td><td className="px-3 py-2 border-b">経歴・実績・動画を見て、求職者がエージェントを指名する</td></tr>
              <tr><td className="px-3 py-2 border-b">キャリア相談の中身</td><td className="px-3 py-2 border-b">一般論と求人票の説明で終わることがある</td><td className="px-3 py-2 border-b">志望する業界で働いていたエージェント本人に相談できる</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          2026年12月27日時点の公式トップページは「指名転職」を掲げ、「本当に行きたい会社は、スカウトを送ってこない」として、志望する会社の社長に推薦できるエージェントを指名する仕組みと説明しています。
          掲載するエージェントは審査を通った人に限るとし、基準として「紹介する業界にエージェント本人が身を置いていた」「企業の社長と直接話し、経営を担う人を紹介してきた実績がある」「経歴・本人動画・支援事例を相談する前に見比べられる」の3点を示しています。審査の具体的な方法は公開されていません。
          また、「あなたが、担当を選ぶ。担当も、あなたを選ぶ。」と、エージェント側も相談を引き受けるかを判断すると案内しています。
        </p>
        <p className="text-sm text-text-secondary mb-3">
          利用規約では、CARINARに登録する「ヘッドハンター」を「人材を紹介または求職者に企業を紹介することを業としている、本サービスに登録を行う法人もしくは個人」と定義しています。
          つまり、CARINARで相談する相手は運営会社の社員とは限らず、外部の人材紹介会社やヘッドハンターである場合があります。
          相談するエージェントが決まったら、そのエージェントの所属会社と有料職業紹介事業の許可番号を、厚生労働省「人材サービス総合サイト」で確認することをおすすめします。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">CARINAR公式サイト</a>（表は2026年11月27日時点の「WHY CARINAR」、表の後の説明は12月27日確認）・<a href="https://carinar.com/terms" className="underline">利用規約 第1条</a>（2026年12月27日確認）。
        </p>

        <h2>相談までの流れ</h2>
        <ol className="space-y-2 text-sm text-text-secondary list-decimal pl-5 mb-3">
          <li><strong>会員登録：</strong>利用規約では、登録情報をもとに運営会社が審査を行い、承認をもって利用登録が完了すると定めています。</li>
          <li><strong>アプリで相談したいエージェントを選ぶ：</strong>全エージェントの経歴・支援事例・動画を見て、リクエストを送ります。複数のエージェントに同時に送ることができます。</li>
          <li><strong>エージェント本人が承諾する：</strong>承諾後はチャットで直接やり取りし、日程を調整します。エージェントの状況やタイミングにより、すべてのリクエストに応じられない場合があると記載されています。</li>
          <li><strong>オンラインで相談する：</strong>費用はかかりません。転職の時期が決まっていない段階や、市場価値を知るための相談でも構わないと案内しています。</li>
          <li><strong>必要に応じて転職活動へ進む：</strong>公式トップページでは「無理な転職斡旋なし」と案内しています。</li>
        </ol>
        <p className="text-sm text-text-secondary mb-3">
          勤務先を指定してプロフィールを非表示にする機能があり、会員登録後に設定できます。
          エージェントからの承諾や返信は、アプリのプッシュ通知で届くと案内されています。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">CARINAR公式トップページ</a>・<a href="https://apps.apple.com/jp/app/id6760984116" className="underline">App Store「転職 キャリナー」アプリ説明</a>・<a href="https://carinar.com/terms" className="underline">利用規約 第3条</a>（2026年12月27日確認）。チャットでの日程調整、プッシュ通知、すべてのリクエストに応じられない場合がある旨は、App Storeのアプリ説明に記載されています。上記は公式の案内であり、当サイトがサービスを利用して確かめた内容ではありません。
        </p>

        <h2>公式サイトに掲載されているエージェントの例</h2>
        <p className="text-sm text-text-secondary mb-3">
          2026年12月14日時点の公式トップページには、{agentTotal}名のエージェントの氏名と一言紹介（前職や実績）が表示されています。
          一言紹介の種類で当サイトが分類すると、次のとおりです。各エージェントの所属会社は、公式サイトのプロフィールページに記載されています（後述の集計をご覧ください）。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">一言紹介の種類（当サイトの分類）</th>
                <th className="text-right px-3 py-2 border-b">人数</th>
                <th className="text-left px-3 py-2 border-b">公式の表記</th>
              </tr>
            </thead>
            <tbody>
              {agentGroups.map((g) => (
                <tr key={g.group}>
                  <td className="px-3 py-2 border-b">{g.group}</td>
                  <td className="text-right px-3 py-2 border-b">{g.count}名</td>
                  <td className="px-3 py-2 border-b">{g.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          コンサルティングファームと金融（証券・投資銀行・M&amp;A仲介）の出身者が{agentTotal}名中11名で、公式が案内する対象領域（M&amp;A・投資銀行・PEファンド・コンサルなど）と一致しています。
          事業会社の出身者は3名で、マーケティング職やエンジニア職などでの転職を考えている方は、希望領域のエージェントが在籍しているかを先に確認することをおすすめします。
          表示される顔ぶれは変わる可能性があり、アプリには上記以外のエージェントが掲載されている場合もあります。
        </p>
        <p className="text-xs text-text-muted mb-4">出典：<a href={OFFICIAL_URL} className="underline">CARINAR公式トップページ</a>（2026年12月14日確認）。分類と集計は当サイトによるものです。</p>
        <p className="text-sm text-text-secondary mb-3">
          このうち次の5名は、公式トップページで経歴つきで紹介されています（2026年12月27日確認）。経歴と得意領域は、いずれも公式サイトの紹介文にもとづきます。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">氏名</th>
                <th className="text-left px-3 py-2 border-b">公式サイトに掲載されている主な経歴</th>
                <th className="text-left px-3 py-2 border-b">得意領域（公式表記）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b whitespace-nowrap">森本 千賀子</td><td className="px-3 py-2 border-b">リクルートエージェント、リクルートエグゼクティブエージェントを経て、morich 代表取締役</td><td className="px-3 py-2 border-b">CxO・経営幹部／ファンド投資先社長</td></tr>
              <tr><td className="px-3 py-2 border-b whitespace-nowrap">高野 秀敏</td><td className="px-3 py-2 border-b">インテリジェンス（現パーソルキャリア）、エージェントセブン創業を経て、キープレイヤーズ 代表取締役</td><td className="px-3 py-2 border-b">CxO・経営幹部／ファンド投資先社長／CTO・VPoE候補</td></tr>
              <tr><td className="px-3 py-2 border-b whitespace-nowrap">佐藤 鉄平</td><td className="px-3 py-2 border-b">監査法人トーマツ、リクルートエグゼクティブエージェント、KPMGコンサルティングを経て、バッテリー・コンサルティング</td><td className="px-3 py-2 border-b">戦略コンサル／総合コンサル／投資銀行・M&amp;A</td></tr>
              <tr><td className="px-3 py-2 border-b whitespace-nowrap">三原 卓也</td><td className="px-3 py-2 border-b">三井物産、ゴールドマン・サックス、ベイン・アンド・カンパニーを経て、ANDONE 代表取締役</td><td className="px-3 py-2 border-b">戦略コンサル／総合コンサル／PEファンド</td></tr>
              <tr><td className="px-3 py-2 border-b whitespace-nowrap">堀江 大介</td><td className="px-3 py-2 border-b">元野村證券。ヤマトヒューマンキャピタル 代表取締役（運営会社）</td><td className="px-3 py-2 border-b">公式トップでは、ファンド業界への転職支援の事例とともに紹介</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-2">
          掲載されている5名のうち4名は、運営会社のヤマトヒューマンキャピタル株式会社とは別の会社に所属しており、1名は運営会社の代表取締役です。
          CARINARは、運営会社の社員だけでなく外部のエージェントにも相談できる場であることが分かります。
          掲載内容は随時変わる可能性があるため、最新の在籍状況はアプリでご確認ください。
        </p>
        <p className="text-xs text-text-muted mb-8">出典：<a href={OFFICIAL_URL} className="underline">CARINAR公式トップページ</a>（2026年11月27日確認。5名の掲載は12月27日に確認）。</p>

        <h2 id="agents-all">プロフィールが公開されているエージェント39名の所属（当サイト集計）</h2>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトでは、エージェントごとのプロフィールページ（所属会社・得意領域・支援事例の一部）が公開されています。2026年12月27日時点で公開されていた39名分の所属会社を当サイトで集計しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead><tr className="bg-gray-50"><th className="text-left px-3 py-2 border-b">所属</th><th className="text-right px-3 py-2 border-b">人数</th><th className="text-left px-3 py-2 border-b">補足</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">運営会社（ヤマトヒューマンキャピタル株式会社）</td><td className="text-right px-3 py-2 border-b">17名</td><td className="px-3 py-2 border-b">39名の約44%</td></tr>
              <tr><td className="px-3 py-2 border-b">運営会社以外の人材紹介会社など</td><td className="text-right px-3 py-2 border-b">22名</td><td className="px-3 py-2 border-b">20社（bloom株式会社・タイグロンパートナーズ株式会社が各2名、ほかは1社1名）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          運営会社以外に所属するエージェントが半数を超えており、相談相手によって職業紹介を行う事業者が異なります。指名する前に、プロフィールで所属会社を確認し、必要に応じて厚生労働省「人材サービス総合サイト」でその会社の許可番号を確認することをおすすめします。
        </p>
        <p className="text-xs text-text-muted mb-8">出典：CARINAR公式サイトのエージェントプロフィールページ（39名分、2026年12月27日確認）。集計は当サイトによるもので、プロフィールは随時追加・変更されます。</p>

        <h2 id="cases">公式サイトに掲載されている支援事例6件（当サイト集計）</h2>
        <p className="text-sm text-text-secondary mb-3">
          2026年12月14日時点の公式トップページには、エージェントが支援した転職事例が6件掲載されています。転職前後の勤務先・年齢・年収と、支援したエージェントの所属会社を整理しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">転職前</th>
                <th className="text-left px-3 py-2 border-b">転職後</th>
                <th className="text-left px-3 py-2 border-b">年齢</th>
                <th className="text-left px-3 py-2 border-b">年収（公式表記）</th>
                <th className="text-left px-3 py-2 border-b">支援したエージェントの所属</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c, i) => (
                <tr key={i}>
                  <td className="px-3 py-2 border-b">{c.before}</td>
                  <td className="px-3 py-2 border-b">{c.after}</td>
                  <td className="px-3 py-2 border-b whitespace-nowrap">{c.age}</td>
                  <td className="px-3 py-2 border-b">{c.pay}</td>
                  <td className="px-3 py-2 border-b">{c.agentCo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>支援したエージェントの所属：</strong>6件中5件は運営会社以外の人材紹介会社のエージェントで、運営会社ヤマトヒューマンキャピタルのエージェントは1件でした。CARINARが外部のエージェントに相談する場であることが、事例からも分かります。</li>
          <li><strong>転職先の領域：</strong>投資銀行、M&amp;A仲介（2件）、コンサルティングファーム、人材紹介会社、外資系IT企業の営業で、公式が案内する対象領域に沿った事例です。</li>
          <li><strong>年齢：</strong>記載のある5件は27〜39歳でした。</li>
          <li><strong>読み方の注意：</strong>年収は公式サイトの表記どおりで、インセンティブやOTE（目標達成時の想定年収）を含むものがあります。公式が選んで掲載した事例のため、利用者全体の平均的な結果を示すものではありません。当サイトでは各事例の内容を確かめることはできていません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">出典：<a href={OFFICIAL_URL} className="underline">CARINAR公式トップページ「支援事例」</a>（2026年12月14日確認）。集計は当サイトによるもので、エージェントの氏名は省略しています。</p>

        <h2 id="terms">登録前に利用規約で確認しておきたい3点</h2>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトのよくある質問には書かれていないものの、利用規約で定められている点を整理しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">項目</th>
                <th className="text-left px-3 py-2 border-b">利用規約の定め</th>
                <th className="text-left px-3 py-2 border-b">利用者が気をつけたいこと</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b whitespace-nowrap">個人情報の提供先（第14条）</td><td className="px-3 py-2 border-b">個人ユーザーの個人情報は、本サービスを利用する全ての法人等ユーザー（求人企業・ヘッドハンター）に提供される</td><td className="px-3 py-2 border-b">勤務先や取引先に見られたくない場合は、会員登録後すぐに企業を指定した非表示の設定を行う</td></tr>
              <tr><td className="px-3 py-2 border-b whitespace-nowrap">登録の抹消（第9条）</td><td className="px-3 py-2 border-b">運営会社からの連絡に一定期間返答がない場合や、最終の利用から一定期間利用がない場合などは、事前の通知なく登録を抹消できる</td><td className="px-3 py-2 border-b">長く使わない予定でも、運営会社からの連絡には返答しておく。「一定期間」の長さは規約に記載がない</td></tr>
              <tr><td className="px-3 py-2 border-b whitespace-nowrap">退会（第10条）</td><td className="px-3 py-2 border-b">運営会社の定める退会手続により退会できる</td><td className="px-3 py-2 border-b">具体的な手順は公式トップページと規約に記載がないため、アプリ内の案内か運営会社に確認する</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://carinar.com/terms" className="underline">CARINAR利用規約</a>（2025年2月17日施行・2026年12月14日確認）。</p>

        <h2 id="placements">運営会社の就職実績（厚生労働省の登録情報）</h2>
        <p className="text-sm text-text-secondary mb-4">
          有料職業紹介事業者は、就職者数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省「人材サービス総合サイト」に毎年登録しています。
          運営会社のヤマトヒューマンキャピタル株式会社（許可番号13-ユ-309116）の登録内容は次のとおりです。早期離職の割合は当サイトが算出しました。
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
          <li><strong>就職者の推移：</strong>令和2年度の62人から令和7年度の478人へ増えており、6年度分の合計は{placementTotal}人です。いずれの年度も就職者全員が無期雇用として登録されています。</li>
          <li><strong>早期離職：</strong>令和7年度は42人（8.8%）で、令和4年度までの各年度1〜2人から、人数・割合ともに増えています。</li>
          <li><strong>数値の範囲について：</strong>この数値は運営会社全体の登録内容で、運営会社の転職エージェント事業による就職者を含みます。CARINAR経由の就職者だけを切り出した数値ではありません。また、外部のエージェントが紹介した就職者は、そのエージェントが所属する事業者の数値として登録されると考えられます。</li>
          <li><strong>登録上の所在地：</strong>東京都千代田区平河町2-5-3 MIDORI.so NAGATACHO 4Fで、公式サイトの会社概要と一致しています。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」職業紹介事業詳細（ヤマトヒューマンキャピタル株式会社）</a>（令和8年11月1日現在の掲載情報を2026年11月27日に確認）。
          「情報登録年度」は同サイトの表記どおりです。離職者の割合は「無期雇用のうち6か月以内の離職者÷うち無期雇用」で当サイトが算出した値です。
        </p>

        <h2 id="reviews">CARINARの口コミ・評判（App Store・Googleマップ）</h2>
        <p className="text-sm text-text-secondary mb-3">
          当サイトでは、提供元や評価の件数を確認できる投稿のみを対象にしています。2026年11月27日時点で確認できたのは、App Storeのアプリ評価と、運営会社のGoogleマップの評価の2つです。
          当サイトの検索（2026年11月27日）では、口コミサイトにCARINARの利用者投稿は見つかりませんでした。アプリの配信開始が2026年4月のため、投稿が少ない段階です。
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
                <td className="px-3 py-2 border-b">App Store「転職 キャリナー」（提供元 YAMATO HUMAN CAPITAL, Inc.）</td>
                <td className="px-3 py-2 border-b">平均4.6・評価9件（12月14日も同じ件数。本文付きの投稿4件：★5が1件・★4が2件・★3が1件、2026年4月9日〜5月20日）</td>
                <td className="px-3 py-2 border-b">「会社ごとの裏話」や業界の情勢、専門的な内容の解説が情報収集・勉強に役立つ（2件）、動画が止まらずに再生できる（1件）、見やすい（1件）。改善点として、メッセージがたまる一方で整理しにくいという指摘が1件ありました。転職サービスとしてはまだ利用していないと明記した投稿もあり、エージェントへの相談結果に触れた投稿はありませんでした。</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b">Googleマップ「ヤマトヒューマンキャピタル㈱」（東京都千代田区平河町）</td>
                <td className="px-3 py-2 border-b">4.6・143件（APIで本文を取得できた5件はすべて★5、2026年8月〜11月の投稿）</td>
                <td className="px-3 py-2 border-b">担当者の名前を挙げて、書類添削・面接対策・年収交渉まで支援を受けた、連絡が早い、志望企業に詳しい別の担当者との面談を設けてもらった、という内容です。運営会社の転職エージェント事業全体への投稿で、CARINARのアプリ経由の相談かどうかは書かれていません。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>投稿を読むときの注意：</strong>Googleマップで本文を取得できた5件のうち1件は、冒頭に「以下は、そのままGoogle口コミに投稿できる、詳細で自然な文章です。事実と異なる箇所だけ調整してください。」という文言が残っていました。文章作成ツールなどで作った下書きをそのまま投稿した可能性があり、当サイトでは内容の真偽を判断できません。</li>
          <li><strong>低い評価の内容：</strong>APIで取得できる本文は5件までで、すべて★5でした。143件のうち低い評価の件数や内容は確認できていません。</li>
          <li><strong>評価の範囲：</strong>CARINARには運営会社以外のエージェントも登録しているため、相談の満足度は指名したエージェントによって異なると考えられます。指名前に、本ページの「<a href="#placements" className="underline">運営会社の就職実績</a>」や各エージェントの経歴をあわせて確認することをおすすめします。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href="https://apps.apple.com/jp/app/id6760984116" className="underline">App Store「転職 キャリナー」</a>（Appleの公開API〈iTunes Search API・カスタマーレビューRSS〉で2026年11月27日に取得。平均評価は小数第2位を四捨五入）、
          Googleマップ「ヤマトヒューマンキャピタル㈱」（Google Places APIで2026年11月27日に取得。住所は公式サイトの会社概要と一致）。要約は当サイトによるもので、個人が特定される担当者名は掲載していません。
        </p>

        <h2>CARINARが向いている人・他サービスと併用したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>担当者の経歴や得意領域を確かめてから相談したい人</li>
              <li>投資銀行・PEファンド・VC・M&amp;A・戦略コンサルを志望し、その業界の出身者に相談したい人</li>
              <li>スタートアップの経営幹部・CxO候補のポジションを検討している人</li>
              <li>複数のエージェントに相談して比べたい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスとの併用を検討したい人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>求人を自分で検索して数多く比べたい人 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>や<Link href="/review/recruit-direct-scout/" className="text-teal underline">リクルートダイレクトスカウト</Link>が候補です</li>
              <li>コンサル・M&amp;A・FASの求人を1社のエージェントでまとめて相談したい人 →<Link href="/review/remedy/" className="text-teal underline">リメディ</Link>や<Link href="/review/newma/" className="text-teal underline">NewMA</Link>も比較対象になります</li>
              <li>コンサル未経験で業界研究から始めたい人 →<Link href="/review/myvision/" className="text-teal underline">MyVision</Link>が候補です</li>
              <li>外資系・管理職の求人も幅広く見たい人 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link>が候補です</li>
              <li>運営会社の転職支援サービスも比べたい人 →<Link href="/review/yamato-hc/" className="text-teal underline">ヤマトヒューマンキャピタル</Link>の支援内容と就職実績をご確認ください</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          業界・職種別の選び方は<Link href="/industry/consulting/" className="text-teal underline">コンサル業界の転職エージェント</Link>と<Link href="/type/high-class/" className="text-teal underline">ハイクラス向け転職エージェント</Link>でも解説しています。
        </p>

        <h2>CARINAR よくある質問</h2>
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
          CARINAR（キャリナー）は、相談する転職エージェントを経歴・支援事例・動画から自分で選べる転職サービスです。
          M&amp;A・投資銀行・PEファンド・VC・コンサル・スタートアップ経営幹部などの領域を対象としており、求職者の費用はかかりません。
          運営会社のヤマトヒューマンキャピタル株式会社は有料職業紹介事業の許可（13-ユ-309116）を受けています。
          求人数・登録者数は公表されていないため、希望する領域のエージェントが在籍しているかは、アプリでご確認ください。
        </p>
        <p className="text-sm text-text-secondary mb-8">
          公式サイト：<a href={OFFICIAL_URL} className="text-teal underline">CARINAR（carinar.com）</a>
          ご利用前に、公式サイトにて最新情報をご確認ください。
        </p>

        <FelmatCta slug="carinar" heading="CARINARの公式サイトで相談したいエージェントを探す" note="登録・利用は無料です（公式サイトのよくある質問・利用規約第5条より）。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">CARINARを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/remedy/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リメディの詳細
            </Link>
            <Link href="/review/newma/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              NewMA(ニューマ)の詳細
            </Link>
            <Link href="/review/bizreach/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ビズリーチの詳細
            </Link>
            <Link href="/review/jac/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              JACリクルートメントの詳細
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
