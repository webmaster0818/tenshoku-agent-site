import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

type Tool = { name: string; org: string; reg: string; q: string; time: string; result: string; url: string; note: string; free: boolean };

// 2026年12月1日に各公式ページで確認。「記載なし」は公式ページに値の記載がないもの
const TOOLS: Tool[] = [
  {
    name: "職業興味検査（job tag）",
    org: "厚生労働省（労働政策研究・研修機構の研究成果を公開）",
    reg: "不要",
    q: "42問（画面の表示）",
    time: "記載なし",
    result: "職業興味のプロフィールと、興味の特徴に近い職業リスト",
    url: "https://shigoto.mhlw.go.jp/User/faq",
    note: "どんな分野の仕事に興味が向いているかを知りたい人",
    free: true,
  },
  {
    name: "仕事価値観検査（job tag）",
    org: "厚生労働省（同上）",
    reg: "不要",
    q: "44問（画面の表示）",
    time: "記載なし",
    result: "仕事で重視する価値観のプロフィールと職業リスト",
    url: "https://shigoto.mhlw.go.jp/User/faq",
    note: "仕事で何を大切にしたいかを整理したい人",
    free: true,
  },
  {
    name: "職業適性テスト（Gテスト・job tag）",
    org: "厚生労働省（同上）",
    reg: "不要",
    q: "記載なし（ベーシック3種・アドバンス3種の検査）",
    time: "10分程度（アドバンスまで18〜20分程度）",
    result: "「問題を素早く正確に解く力」をグラフと表で表示",
    url: "https://shigoto.mhlw.go.jp/User/GTest/Introduction/Part1",
    note: "能力面の得意・不得意を確かめたい人。開始後は中断できない",
    free: true,
  },
  {
    name: "ポータブルスキル見える化ツール（job tag）",
    org: "厚生労働省",
    reg: "不要",
    q: "記載なし（29点の持ち点をスキル項目に割り振る方式）",
    time: "15分程度",
    result: "入力した数値に近い5つの職務・職位",
    url: "https://shigoto.mhlw.go.jp/User/VocationalAbilityDiagnosticTool/Step1",
    note: "想定利用者はミドルシニア層のホワイトカラー職種の人",
    free: true,
  },
  {
    name: "グッドポイント診断（リクナビNEXT）",
    org: "リクルート（独自のノウハウで開発と案内）",
    reg: "必要（会員登録は無料）",
    q: "記載なし（3部構成・選択式）",
    time: "約30分（制限時間あり）",
    result: "18種類の特徴から5つの強みを文章で表示",
    url: "https://next.rikunabi.com/goodpoint/",
    note: "自分の強みを言葉にして職務経歴書に生かしたい人。1人1回のみ・途中保存不可",
    free: true,
  },
  {
    name: "コンピテンシー診断（ミイダス）",
    org: "ミイダス株式会社（HRサイエンス研究所が監修）",
    reg: "必要（市場価値診断を受けて登録後）",
    q: "記載なし",
    time: "20分ほど",
    result: "パーソナリティ・ストレス耐性・相性の良い上司や部下のタイプなど52項目",
    url: "https://miidas.jp/landing/about_competency",
    note: "向いている働き方や職場の人間関係の傾向を知りたい人",
    free: true,
  },
  {
    name: "キャリアタイプ診断（doda）",
    org: "パーソルキャリア株式会社",
    reg: "必要（dodaの会員登録）",
    q: "120問（5つの選択肢から回答）",
    time: "記載なし",
    result: "A〜Eの5タイプ、性格・気質と能力の傾向、向いている仕事スタイル・企業風土",
    url: "https://doda.jp/dcfront/personality/personalityIndex/",
    note: "性格と能力の両面から向いている企業風土まで知りたい人",
    free: true,
  },
];

const N = TOOLS.length;
const NO_REG = TOOLS.filter((t) => t.reg === "不要").length;
const CHECKED = "2026年12月1日";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tekishoku-shindan/" },
  title: `無料の適職診断おすすめ${N}選｜登録不要は厚生労働省job tagの4つ・設問数と所要時間を公式で比較【2026年】`,
  description: `無料で使える適職診断${N}つを、公式ページで確認した会員登録の要否・設問数・所要時間・結果で分かることで比較しています。会員登録が不要なのは厚生労働省job tagの${NO_REG}つです。目的別の選び方と、公式が示す結果の受け止め方の注意点も掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `無料の適職診断おすすめ${N}選｜登録不要・設問数・所要時間を公式で比較`,
    description: "厚生労働省job tagと転職サービスの無料診断を、公式ページの記載にもとづいて比較しています。",
  },
};

const faq = [
  {
    q: "会員登録なしで使える無料の適職診断はありますか？",
    a: `厚生労働省の職業情報提供サイト「job tag」の職業興味検査・仕事価値観検査・職業適性テスト（Gテスト）・ポータブルスキル見える化ツールは、会員登録なしで利用できます。利用規約に「利用者は、本サイトを無償で利用することができます」と定められています。ログインしない場合、マイリストに保存した結果は24時間で自動的に削除されます（${CHECKED}確認）。`,
  },
  {
    q: "適職診断の結果はどのくらい信用してよいですか？",
    a: "job tag のよくある質問では、職業興味検査・仕事価値観検査の職業リストは学歴・就業経験・資格・専門性を考慮していないため、予想と異なる職業が示されることもあり「あくまでも参考として」活用するよう案内しています。dodaのキャリアタイプ診断も、結果は「今現在のあなたの状態」で、今後の行動によって変化すると説明しています。診断の結果だけで進路を決めず、自己分析のきっかけとして使うことをおすすめします。",
  },
  {
    q: "最初にどの診断を受ければよいですか？",
    a: "興味のある分野が決まっていない場合は、登録不要で受けられる job tag の職業興味検査と仕事価値観検査から始める方法があります。転職活動の書類で使う強みを知りたい場合はリクナビNEXTのグッドポイント診断、職場の人間関係や働き方の傾向を知りたい場合はミイダスのコンピテンシー診断が目的に合っています。",
  },
  {
    q: "診断の結果を転職活動にどう生かせますか？",
    a: "診断で分かった強みや価値観は、職務経歴書の自己PRや、転職エージェントとの面談で希望を伝える材料になります。ただし、診断で示された職業に応募する必要はありません。job tag のよくある質問でも、Gテストの職業例は「その職業に就かなければならないことを意味しているのではありません」と記載されています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 job tag よくある質問（Q17・Q18）", url: "https://shigoto.mhlw.go.jp/User/faq" },
  { label: "厚生労働省 job tag 利用規約", url: "https://shigoto.mhlw.go.jp/User/tos" },
  { label: "厚生労働省 job tag 当サイトについて", url: "https://shigoto.mhlw.go.jp/User/about" },
  { label: "厚生労働省 job tag 職業適性テスト（Gテスト）", url: "https://shigoto.mhlw.go.jp/User/GTest/Introduction/Part1" },
  { label: "厚生労働省 job tag ポータブルスキル見える化ツール", url: "https://shigoto.mhlw.go.jp/User/VocationalAbilityDiagnosticTool/Step1" },
  { label: "リクナビNEXT グッドポイント診断", url: "https://next.rikunabi.com/goodpoint/" },
  { label: "リクナビNEXT ヘルプ（グッドポイント診断）", url: "https://help.next.rikunabi.com/s/article/000025367" },
  { label: "ミイダス コンピテンシー診断（特性診断）", url: "https://miidas.jp/landing/about_competency" },
  { label: "doda キャリアタイプ診断", url: "https://doda.jp/dcfront/personality/personalityIndex/" },
  { label: "労働政策研究・研修機構 キャリア・インサイト 利用上の留意点", url: "https://www.jil.go.jp/institute/seika/careerinsites/06_notice/index.html" },
];
const link = "text-teal font-bold hover:underline";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "無料の適職診断" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            無料の適職診断おすすめ{N}選｜登録不要・設問数・所要時間を公式で比較【2026年】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${N}つ`, l: "当サイトが公式ページで確認した無料の診断" },
              { v: `${NO_REG}つ`, l: "会員登録が不要（いずれも厚生労働省 job tag）" },
              { v: "10分程度", l: "最も短い所要時間の記載（Gテスト・ベーシック）" },
              { v: "120問", l: "公式に記載された最も多い設問数（doda）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            無料で使える適職診断のうち、当サイトが公式ページで内容を確認できた{N}つを比較しました。<strong>会員登録なしで受けられるのは、厚生労働省の職業情報提供サイト「job tag」の{NO_REG}つ</strong>です。
            転職サービスの診断（リクナビNEXT・ミイダス・doda）は会員登録が必要ですが、強みの文章や性格・働き方の傾向など、結果で分かる内容が詳しい点が特徴です。
            どの診断も、公式は結果を「参考」として使うよう案内しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に各公式ページで確認した内容です。設問数・所要時間は公式に記載がある値だけを掲載し、記載がないものは「記載なし」としています。掲載順は運営元ごとの並びで、優劣を示すものではありません。
          </p>
        </div>

        <h2>無料の適職診断{N}選の比較表</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">診断</th>
                <th className="p-3 text-left">会員登録</th>
                <th className="p-3 text-left">設問数</th>
                <th className="p-3 text-left">所要時間</th>
                <th className="p-3 text-left rounded-tr-lg">結果で分かること</th>
              </tr>
            </thead>
            <tbody>
              {TOOLS.map((t) => (
                <tr key={t.name} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-navy">{t.name}</td>
                  <td className="p-3">{t.reg}</td>
                  <td className="p-3">{t.q}</td>
                  <td className="p-3">{t.time}</td>
                  <td className="p-3">{t.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※いずれも利用料は無料です（job tag は利用規約、各転職サービスは公式ページの表示）。job tag の設問数は、当サイトが{CHECKED}に検査画面で確認した表示です。job tag の3検査の問題は利用規約で複製・配信が禁止されているため、設問の内容は掲載していません。
        </p>

        <h2>各診断の特徴と向いている人</h2>
        <div className="space-y-4 mb-10">
          {TOOLS.map((t, i) => (
            <div key={t.name} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{i + 1}. {t.name}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">運営：{t.org}</p>
              <p className="text-sm text-text-secondary leading-relaxed">結果で分かること：{t.result}</p>
              <p className="text-sm text-text-secondary leading-relaxed">向いている人：{t.note}</p>
              <p className="text-xs text-text-muted mt-1"><a href={t.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">公式ページ</a>（{CHECKED}確認）</p>
            </div>
          ))}
        </div>

        <h2>目的別の選び方</h2>
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">知りたいこと</th>
                <th className="p-3 text-left rounded-tr-lg">合っている診断</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">登録せずに、すぐ試したい</td><td className="p-3">job tag の4つ（職業興味検査・仕事価値観検査・Gテスト・ポータブルスキル見える化ツール）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">興味のある分野・大切にしたい価値観</td><td className="p-3">職業興味検査・仕事価値観検査</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">事務処理などの能力面の得意・不得意</td><td className="p-3">職業適性テスト（Gテスト）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">これまでの経験が生きる職務（40代以降）</td><td className="p-3">ポータブルスキル見える化ツール</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">応募書類に書ける強み</td><td className="p-3">グッドポイント診断</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">職場の人間関係・ストレス耐性の傾向</td><td className="p-3">コンピテンシー診断</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">向いている仕事スタイル・企業風土</td><td className="p-3">キャリアタイプ診断</td></tr>
            </tbody>
          </table>
        </div>

        <h2>公式が示している結果の受け止め方</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "職業リストは学歴・経験・資格を考慮していない（job tag）", d: "よくある質問では、職業興味検査・仕事価値観検査の職業リストは「回答者の学歴、就業経験、取得資格、専門性などは考慮されていない」ため、予想と異なる職業が示されることもあり、「あくまでも参考として」活用するよう案内しています。" },
            { t: "示された職業に就く必要はない（job tag・労働政策研究・研修機構）", d: "Gテストの職業例は「その職業に就かなければならないことを意味しているのではありません」と記載されています。労働政策研究・研修機構も、キャリア・インサイト（有償のシステム）の利用上の留意点で、示された職業名は就くことを勧める意図ではないと説明しています。" },
            { t: "結果は今の状態で、変化する（doda）", d: "キャリアタイプ診断のよくある質問では、結果は「今現在のあなたの状態であって、優劣を見るものではありません」とし、今後の行動やトレーニングで変化すると説明しています。" },
            { t: "考え込まず素直に回答する（job tag・リクナビNEXT）", d: "job tag は実際の就業の可能性などを考えず思ったまま回答すること、リクナビNEXTは考え込まず素直に回答することを求めています。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※労働政策研究・研修機構の「キャリア・インサイト」は、一般社団法人雇用問題研究会が販売するシステムで、無料のWeb診断ではないため比較表には含めていません。マイナビ転職の診断は、設問数・所要時間などの記載が少ない、または期間限定の企画と表示されているため、当サイトでは今回の比較から外しています。
        </p>

        <h2>診断の後にすること</h2>
        <p className="mb-10">
          診断で分かった興味や強みは、仕事選びの軸を言葉にする材料になります。職務経歴書の自己PRへの生かし方は<Link href="/knowledge/resume/" className={link}>職務経歴書の書き方</Link>、
          転職エージェントへの希望の伝え方は<Link href="/knowledge/agent-briefing/" className={link}>エージェントへの伝え方</Link>で解説しています。
          今の仕事が合わないと感じている場合は<Link href="/knowledge/shigoto-muitenai/" className={link}>仕事が向いてないと感じたとき</Link>もご覧ください。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((x) => (
            <div key={x.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {x.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/miidas/" className={link}>ミイダスの評判</Link></li>
          <li><Link href="/review/doda/" className={link}>dodaの評判</Link></li>
          <li><Link href="/review/wantedly/" className={link}>Wantedly(ウォンテッドリー)の評判</Link></li>
          <li><Link href="/review/pasona-career/" className={link}>パソナキャリアの評判</Link></li>
          <li><Link href="/knowledge/20dai-nenshu-700man/" className={link}>20代で年収700万円の人の割合</Link></li>
          <li><Link href="/type/inexperienced/" className={link}>未経験の職種に転職したい人向けの転職エージェント</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
