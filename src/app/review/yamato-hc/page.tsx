import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";

const TITLE = "ヤマトヒューマンキャピタルの評判・口コミは？M&A・ファンド・コンサル転職の支援内容と就職実績を確認【2026年12月】";

export const metadata: Metadata = {
  alternates: { canonical: "/review/yamato-hc/" },
  title: TITLE,
  description:
    "ヤマトヒューマンキャピタルの評判を、Googleマップ（4.6・145件）とみん評（5件）、厚生労働省に登録された就職者数で確認しています。支援領域、コンサルタントの指名、費用、相談の流れも公式情報で整理しています（2026年12月28日更新）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "経営×ファイナンス領域の転職エージェント、ヤマトヒューマンキャピタルについて、支援領域・許可番号・就職者数・口コミの傾向を整理しています。",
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/yamato-hc/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "ヤマトヒューマンキャピタルとはどのような転職エージェントですか？",
    a: "ヤマトヒューマンキャピタル株式会社（東京都千代田区平河町、代表取締役 堀江 大介氏）が運営する、経営×ファイナンス領域の転職エージェントです。公式サイトでは、M&A・ファンド、コンサルティング、金融（投資銀行・証券・アセットマネジメントなど）、大手事業会社（外資IT・製造業・経営企画など）、スタートアップ（CFO・CTOなどの経営幹部やエンジニア）の5つを支援領域としています（2026年12月28日確認）。",
  },
  {
    q: "ヤマトヒューマンキャピタルの利用に費用はかかりますか？",
    a: "求職者の費用はかかりません。公式サイトの「求職者のみなさまへ」では、求職者から徴収する手数料について「手数料は一切申し受けません」と記載しています。キャリア相談の申し込みも無料と案内しています（2026年12月28日確認）。",
  },
  {
    q: "ヤマトヒューマンキャピタルの口コミ・評判はどうですか？",
    a: "Googleマップの「ヤマトヒューマンキャピタル㈱」の評価は4.6・145件です（2026年12月3日取得）。APIで本文を取得できた5件はすべて★5で、書類添削・面接対策・年収交渉まで一貫して支援を受けた、志望企業に詳しい別の担当者との面談を設けてもらったという内容でした。ただし、取得できたのは5件のみで低い評価の内容は確認できておらず、うち1件には文章作成ツールの下書きと思われる文言が残っていました。口コミサイト「みん評」には5件が掲載されており、満足度は5が3件・4が2件です（2026年12月17日確認）。みん評が表示する総合点は2.74で、投稿の単純平均（4.6）とは一致しません。",
  },
  {
    q: "未経験からM&AやPEファンドに転職できますか？",
    a: "公式サイトでは「未経験から M＆A、PEファンド、VC、投資銀行など難関職種への転職支援実績多数」と案内しています。ただし、未経験者を対象とする求人の数や採用の条件は公表されていません。経歴によって紹介できる求人は変わるため、キャリア相談で確認することをおすすめします（2026年12月28日確認）。",
  },
  {
    q: "CARINAR（キャリナー）とはどう違いますか？",
    a: "CARINARは同じヤマトヒューマンキャピタル株式会社が運営するサービスで、相談したい転職エージェントを経歴や動画から自分で選び、相談をリクエストする仕組みです。CARINARには運営会社以外のエージェントも登録しています。一方、本ページで解説している転職エージェントサービスは、同社のキャリアアドバイザーが担当して求人紹介から内定・退職交渉まで支援するものです。",
  },
  {
    q: "地方在住でも相談できますか？",
    a: "公式サイトでは、キャリア相談をオンラインで受け付けています。拠点は東京本社と福岡支社で、厚生労働省に登録された取扱地域は「国内」です。求人の勤務地は企業によって異なるため、希望する地域の求人があるかはキャリア相談でご確認ください（2026年12月28日確認）。",
  },
  {
    q: "求人数は公開されていますか？",
    a: "公式サイトのトップページでは、「選ばれる理由」の項目に「求人数 12,000件以上！」と案内しています。12月17日の確認時は6,000件以上でした。同じページの「転職支援の流れ」には「6,000以上保有」との記載が残っており、どちらも時点の説明はありません（2026年12月28日確認）。このほか、転職サイト「AMBI」の同社のページには2,068件（うち非公開求人696件）が掲載されています（同日確認）。AMBI上の掲載数であり、同社が保有する求人の総数ではありません。",
  },
  {
    q: "担当者（コンサルタント）を指名できますか？",
    a: "公式サイトの「コンサルタント紹介」には119名が掲載されており、得意領域で絞り込んで経歴を確認できます。うち112名には「相談する」のボタンがあり、担当者を選んで相談を申し込めます。希望した担当者が必ず担当するかどうかは明記されていないため、申し込みの際にご確認ください（2026年12月28日確認）。",
  },
  {
    q: "「やばい」「激務」という評判は本当ですか？",
    a: "「やばい」「激務」という検索語には、転職支援を利用した人の評価と、同社で働く社員の評価が混ざっています。OpenWorkやエン カイシャの評判などに掲載されているのは社員の口コミで、転職支援サービスの評価ではありません。利用者の投稿として当サイトが確認できたGoogleマップの5件とみん評の5件は、いずれも★4以上でした。一方、厚生労働省の登録情報では、紹介後6か月以内の離職者の割合が令和7年度に8.8%へ上がっています。入社後のミスマッチを避けるため、求人票と実際の条件の違いを面談で確認しておくことをおすすめします。",
  },
  {
    q: "退会や個人情報の削除はできますか？",
    a: "公式サイトに退会専用の手続きの案内は見当たりませんが、プライバシーポリシーには、登録者本人からの申し出により、個人情報の確認・変更・削除に電話やメールで対応すると記載されています。連絡先は contact@yamatohc.co.jp です（2026年12月28日確認）。",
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
  { year: "令和2年度", total: 62, leave: 1 },
  { year: "令和3年度", total: 71, leave: 1 },
  { year: "令和4年度", total: 83, leave: 2 },
  { year: "令和5年度", total: 145, leave: 6 },
  { year: "令和6年度", total: 248, leave: 14 },
  { year: "令和7年度", total: 478, leave: 42 },
];

const MHLW_URL =
  "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB102030.do?screenId=GICB102030&action=detail&detkey_Detail=13-%E3%83%A6-309116%2C1+++++";
const OFFICIAL_URL = "https://yamatohc.co.jp/";

export default function YamatoHcReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "ヤマトヒューマンキャピタル" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ヤマトヒューマンキャピタルの評判・口コミは？M&amp;A・ファンド・コンサル転職の支援内容と就職実績を確認
          </h1>
          <p className="text-xs text-text-muted mb-3">最終更新: 2026年12月28日（公式サイト・会社概要・コンサルタント紹介・「求職者のみなさまへ」と厚生労働省「人材サービス総合サイト」を12月28日、みん評を12月17日、Googleマップを12月3日に確認）</p>
          <p className="text-text-secondary leading-relaxed">
            ヤマトヒューマンキャピタル（YHC）は、M&amp;A・PEファンド・VC・投資銀行・コンサルティングファーム・スタートアップの経営幹部などへの転職を支援する転職エージェントです。
            本ページでは、支援領域・許可番号・求職者の費用・転職支援の流れを公式サイトで確認し、厚生労働省に登録された就職者数とGoogleマップの評価の傾向をあわせて整理しています。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">ヤマトヒューマンキャピタルの概要</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>M&amp;A・ファンド、コンサル、金融、大手事業会社、スタートアップの5領域が支援対象です</strong>。代表は野村證券出身で、M&amp;A業界のキャリアに関する書籍を出版しています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>厚生労働省に登録された就職者数は、令和2年度の62人から令和7年度の478人へ増えています</strong>。一方、6か月以内の離職者の割合も上がっています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>Googleマップの評価は4.6・145件です</strong>。本文を確認できた投稿は、書類添削から年収交渉までの支援を挙げる内容でした。口コミサイト「みん評」には5件の投稿があります。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の費用はかかりません</strong>。公式サイトに「手数料は一切申し受けません」と記載しています。</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "令和7年度の就職者数", value: "478人" },
            { label: "求人数（公称）", value: "12,000件以上" },
            { label: "相談の方法", value: "オンライン" },
            { label: "求職者の費用", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="yamato-hc" heading="ヤマトヒューマンキャピタルの公式サイトで無料キャリア相談を申し込む" note="求職者からの手数料はかかりません（公式サイト「求職者のみなさまへ」より）。" />

        <h2>ヤマトヒューマンキャピタルの基本データ【2026年12月28日確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">ヤマトヒューマンキャピタル（YHC）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社</th><td className="px-3 py-2 border-b">ヤマトヒューマンキャピタル株式会社（Yamato Human Capital, Inc.）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">代表者</th><td className="px-3 py-2 border-b">代表取締役 堀江 大介（野村證券、ITベンチャー、コンサルティング業界専門の人材紹介会社を経て創業と紹介されています）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">所在地</th><td className="px-3 py-2 border-b">本社：東京都千代田区平河町2-5-3 MIDORI.so NAGATACHO／福岡支社：福岡市博多区祇園町8-13 第一プリンスビル1F</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">設立・従業員数</th><td className="px-3 py-2 border-b">2017年10月13日／法人全体119名、うち人材紹介部門95名（AMBIの同社ページの記載）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">資本金</th><td className="px-3 py-2 border-b">5,000万円</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-309116（許可年月日 平成30年1月1日、取扱職種 全職種、取扱地域 国内）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">支援領域（公式表記）</th><td className="px-3 py-2 border-b">M&amp;A・ファンド（M&amp;Aアドバイザー、M&amp;A仲介、PEファンド、VC、ファンド投資先）／コンサルティング（戦略、総合系、FAS、事業再生、AI・IT）／金融（投資銀行、商業銀行、証券会社、アセットマネジメント）／大手事業会社（外資IT・SaaS、製造業、経営企画、生産技術・設計・R&amp;Dなど）／スタートアップ（CFO・COO・CTOなどのCXO、テックリード、エンジニア）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">コンサルタント</th><td className="px-3 py-2 border-b">119名（公式サイトの「コンサルタント紹介」の掲載人数）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求人数</th><td className="px-3 py-2 border-b">12,000件以上（公式サイトの公称値）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">相談の方法</th><td className="px-3 py-2 border-b">オンラインのキャリア相談（公式サイトのフォームから申し込み）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">求職者の費用</th><td className="px-3 py-2 border-b">無料（求職者からの手数料は一切なし）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">関連サービス</th><td className="px-3 py-2 border-b"><Link href="/review/carinar/" className="text-teal underline">CARINAR（キャリナー）</Link>：エージェント指名型の転職サービス・ビジネス動画メディア</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">ヤマトヒューマンキャピタル公式サイト</a>・
          <a href={`${OFFICIAL_URL}company`} className="underline">「会社概要」</a>・
          <a href={`${OFFICIAL_URL}seekers`} className="underline">「求職者のみなさまへ」</a>・
          <a href={`${OFFICIAL_URL}consult`} className="underline">「コンサルタント紹介」</a>、
          設立・従業員数は<a href="https://en-ambi.com/agency/a-2306/" rel="nofollow noopener" target="_blank" className="underline">AMBI「ヤマトヒューマンキャピタル株式会社」</a>（いずれも2026年12月28日確認）、
          許可年月日・取扱範囲は<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」</a>（2026年12月28日確認）。
        </p>

        <h2 id="consultants">コンサルタント119名の得意領域と指名の方法</h2>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトの「コンサルタント紹介」では、得意領域でコンサルタントを絞り込み、経歴を読んだうえで相談を申し込めます。
          当サイトが2026年12月28日時点の掲載内容を領域別に数えた結果は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">得意領域（公式サイトの分類）</th>
                <th className="text-right px-3 py-2 border-b">掲載人数</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["コンサル", 26],
                ["キャリア発掘", 21],
                ["人材", 19],
                ["M&A仲介", 13],
                ["スタートアップ", 13],
                ["IT／SaaS", 11],
                ["大手事業会社", 9],
                ["投資銀行／金融", 8],
                ["PE／VC", 1],
              ].map(([k, n]) => (
                <tr key={k}><td className="px-3 py-2 border-b">{k}</td><td className="text-right px-3 py-2 border-b">{n}名</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>指名して相談できる人数：</strong>119名のうち112名に「相談する」のボタンがあります。残りの7名は紹介文のみの掲載です。</li>
          <li><strong>領域の偏り：</strong>主な得意領域を「PE／VC」としているコンサルタントは1名です。ただし、1人に1つの領域だけが付いている場合がほとんどで、紹介文でファンドの支援経験に触れているコンサルタントはほかにもいます。ファンドを志望する場合は、紹介文まで確認して選ぶことをおすすめします。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={`${OFFICIAL_URL}consult`} className="underline">ヤマトヒューマンキャピタル公式「コンサルタント紹介」</a>（2026年12月28日確認）を当サイトが集計。1名が3つの領域に登録されているため、領域別の合計は119名と一致しません。
        </p>

        <h2>公式サイトが示す支援の特徴と、公称値の扱い</h2>
        <p className="text-sm text-text-secondary mb-3">
          公式サイトの「選ばれる理由」には、次の数値と支援内容が掲載されています。いずれも同社の公表値で、当サイトでは算出方法を確認できていないものを区別して記載しています。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">公式サイトの記載</th>
                <th className="text-left px-3 py-2 border-b">根拠・算出方法の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">年間28,000名の求職者が登録・相談</td><td className="px-3 py-2 border-b">対象期間・集計方法の記載なし</td></tr>
              <tr><td className="px-3 py-2 border-b">求人数12,000件以上（非公開求人多数）</td><td className="px-3 py-2 border-b">時点の記載なし（同じページの「転職支援の流れ」には6,000以上と記載）</td></tr>
              <tr><td className="px-3 py-2 border-b">ページタイトルの「M&amp;Aの転職支援実績No.1」</td><td className="px-3 py-2 border-b">トップページに根拠の注記は見当たりません</td></tr>
              <tr><td className="px-3 py-2 border-b">模擬面接・ケース面接対策（採用水準に達しない場合は10回以上に及ぶ場合あり）</td><td className="px-3 py-2 border-b">支援内容の説明</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          算出方法が公開されている客観的な数値としては、次の節の厚生労働省の登録情報があります。公称値は参考程度にとどめ、登録情報とあわせてご確認ください。
          なお、登録・相談者数と求人数は12月17日の確認時（年間5,000名・6,000件以上）から変わっていますが、変更の理由や集計方法は説明されていません。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">ヤマトヒューマンキャピタル公式サイト（トップページ「選ばれる理由」）</a>（2026年12月28日確認）。
        </p>

        <h2 id="placements">ヤマトヒューマンキャピタルの就職実績（厚生労働省の登録情報）</h2>
        <p className="text-sm text-text-secondary mb-4">
          有料職業紹介事業者は、紹介によって就職した人数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省「人材サービス総合サイト」に毎年登録しています。
          いずれの年度も就職者全員が無期雇用として登録されています。前年度比と離職者の割合は当サイトが算出しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">情報登録年度</th>
                <th className="text-right px-3 py-2 border-b">就職者数（全員無期雇用）</th>
                <th className="text-right px-3 py-2 border-b">前年度比（当サイト算出）</th>
                <th className="text-right px-3 py-2 border-b">6か月以内の離職者</th>
                <th className="text-right px-3 py-2 border-b">離職者の割合（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {placements.map((p, i) => (
                <tr key={p.year}>
                  <td className="px-3 py-2 border-b">{p.year}</td>
                  <td className="text-right px-3 py-2 border-b">{p.total}人</td>
                  <td className="text-right px-3 py-2 border-b">{i === 0 ? "—" : `${(p.total / placements[i - 1].total).toFixed(2)}倍`}</td>
                  <td className="text-right px-3 py-2 border-b">{p.leave}人</td>
                  <td className="text-right px-3 py-2 border-b">{((p.leave / p.total) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-4">
          <li><strong>就職者の増え方：</strong>令和5年度以降は前年度比1.7〜1.9倍で増えており、令和7年度の478人は令和4年度（83人）の約5.8倍です。</li>
          <li><strong>早期離職の増加：</strong>離職者の割合は令和4年度までの1〜2%台から、令和7年度は8.8%（42人）に上がっています。就職者が急増した時期と重なっており、支援体制の変化との関係は当サイトでは判断できません。</li>
          <li><strong>数値の範囲：</strong>この数値は運営会社全体の登録内容で、CARINAR経由の就職者を区別したものではありません。また、当サイトでは登録内容の正確性を独自に検証することはできません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={MHLW_URL} rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」職業紹介事業詳細（ヤマトヒューマンキャピタル株式会社）</a>（令和8年12月1日現在の掲載情報を2026年12月28日に確認）。
        </p>

        <h2>M&amp;A・コンサル・専門特化型エージェントとの就職者数の比較</h2>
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
              <tr className="bg-teal/5"><td className="px-3 py-2 border-b font-bold">ヤマトヒューマンキャピタル（13-ユ-309116）</td><td className="px-3 py-2 border-b">M&amp;A・ファンド・コンサル</td><td className="text-right px-3 py-2 border-b font-bold">478人</td><td className="text-right px-3 py-2 border-b">8.8%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/remedy/" className="text-teal underline">リメディ</Link>（13-ユ-312160）</td><td className="px-3 py-2 border-b">コンサル・M&amp;A・FAS</td><td className="text-right px-3 py-2 border-b">285人</td><td className="text-right px-3 py-2 border-b">7.0%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/newma/" className="text-teal underline">NewMA</Link>（27-ユ-304092）</td><td className="px-3 py-2 border-b">コンサル・M&amp;A</td><td className="text-right px-3 py-2 border-b">14人</td><td className="text-right px-3 py-2 border-b">0.0%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/rex-advisors/" className="text-teal underline">レックスアドバイザーズ</Link>（13-ユ-300031）</td><td className="px-3 py-2 border-b">会計・税務・経理</td><td className="text-right px-3 py-2 border-b">558人</td><td className="text-right px-3 py-2 border-b">7.0%</td></tr>
              <tr><td className="px-3 py-2 border-b"><Link href="/review/ties/" className="text-teal underline">タイズ</Link>（27-ユ-300393）</td><td className="px-3 py-2 border-b">メーカー</td><td className="text-right px-3 py-2 border-b">1,836人</td><td className="text-right px-3 py-2 border-b">0.4%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：厚生労働省「人材サービス総合サイト」の各社の職業紹介事業詳細（令和8年12月1日現在の掲載情報を2026年12月28日に確認）。離職者の割合は当サイトが算出しました。
        </p>

        <h2>転職支援の流れ（公式サイトの8ステップ）</h2>
        <ol className="space-y-2 text-sm text-text-secondary list-decimal pl-5 mb-3">
          <li><strong>申し込み：</strong>公式サイトのフォームから無料キャリア相談に申し込みます。履歴書・職務経歴書の添付は任意です。</li>
          <li><strong>キャリア相談：</strong>希望に応じてキャリアや求人を提案します。段階的なキャリアチェンジを前提とした長期的な相談にも対応すると案内しています。</li>
          <li><strong>求人紹介：</strong>希望する求人がない場合は、該当企業に求人獲得の営業を行うと記載しています。</li>
          <li><strong>選考対策：</strong>過去の選考情報の共有やケース面接対策を行います。</li>
          <li><strong>応募：</strong>書類の作成を支援します。選考の水準に届いていない場合は、いったん応募を止めることもあると記載しています。</li>
          <li><strong>面接：</strong>面接ごとに面接官からのフィードバックを伝え、次の対策を立てます。</li>
          <li><strong>内定・年収交渉：</strong>応募時点・各回の面接・内定直前に採用企業と年収交渉を行うと案内しています。</li>
          <li><strong>退職交渉・転職：</strong>円満に退職するための交渉の進め方を伝えます。</li>
        </ol>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} className="underline">ヤマトヒューマンキャピタル公式サイト「転職支援の流れ」</a>（2026年12月28日確認）。上記は公式の案内であり、当サイトがサービスを利用して確かめた内容ではありません。
        </p>

        <h2 id="reviews">ヤマトヒューマンキャピタルの口コミ・評判（Googleマップ・みん評）</h2>
        <p className="text-sm text-text-secondary mb-3">
          当サイトでは、提供元や評価の件数を確認できる投稿のみを対象にしています。件数と本文を確認できたのは、Googleマップ（2026年12月3日取得）とみん評（2026年12月17日確認）です。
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
                <td className="px-3 py-2 border-b">Googleマップ「ヤマトヒューマンキャピタル㈱」（東京都千代田区平河町）</td>
                <td className="px-3 py-2 border-b">4.6・145件（APIで本文を取得できた5件はすべて★5、2026年8月〜11月の投稿）</td>
                <td className="px-3 py-2 border-b">担当者の名前を挙げて、書類添削・面接対策・最終面接前の対面面談・年収交渉まで一貫して支援を受けた（複数件）、志望企業に詳しい別の担当者との面談を設けてもらった、個人で応募していた求人についても良い面・悪い面を助言してもらった、という内容です。</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b"><a href="https://minhyo.jp/yamatohc" rel="nofollow noopener" target="_blank" className="underline">みん評「ヤマトヒューマンキャピタル」</a></td>
                <td className="px-3 py-2 border-b">5件（満足度5が3件・4が2件、2026年3月〜6月の投稿）。サイトが表示する総合点は2.74</td>
                <td className="px-3 py-2 border-b">経歴や価値観まで掘り下げて聞いてもらえた、企業ごとの選考の特徴を具体的に教えてもらえた、夜間でも連絡が取れた、という内容です。最終的に別の会社へ進んだ人や、転職を決めていない段階での相談を勧める人の投稿も含まれています。</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b">コエテコキャリア（口コミサイト）</td>
                <td className="px-3 py-2 border-b">確認できず</td>
                <td className="px-3 py-2 border-b">アクセス制限により内容を確認できませんでした。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>投稿を読むときの注意：</strong>本文を取得できた5件のうち1件は、冒頭に「以下は、そのままGoogle口コミに投稿できる、詳細で自然な文章です。事実と異なる箇所だけ調整してください。」という文言が残っていました。文章作成ツールで作った下書きをそのまま投稿した可能性があり、当サイトでは内容の真偽を判断できません。</li>
          <li><strong>みん評の総合点：</strong>投稿5件はいずれも4以上ですが、総合点は2.74と表示されています。総合点は投稿の単純平均（4.6）と一致しないため、点数だけでなく投稿の内容をご確認ください。</li>
          <li><strong>社員の口コミとの区別：</strong>OpenWorkやエン カイシャの評判に掲載されているのは同社で働く社員の評価です。転職支援の利用者の評価ではないため、本ページでは扱っていません。</li>
          <li><strong>低い評価の内容：</strong>APIで取得できる本文は5件までで、145件のうち低い評価の件数や内容は確認できていません。</li>
          <li><strong>評価の範囲：</strong>投稿は運営会社の転職支援全体に対するもので、CARINAR経由の相談かどうかは区別されていません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：Googleマップ「ヤマトヒューマンキャピタル㈱」（Google Places APIで2026年12月3日に取得。住所は公式サイトの会社概要と一致）、みん評（2026年12月17日確認）。要約は当サイトによるもので、個人が特定される担当者名は掲載していません。
        </p>

        <h2>ヤマトヒューマンキャピタルが向いている人・他サービスと併用したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>M&amp;Aアドバイザー・PEファンド・VC・投資銀行・FAS・事業再生への転職を考えている人</li>
              <li>ケース面接など、選考対策を繰り返し受けたい人</li>
              <li>スタートアップのCxOや経営企画など、経営に近いポジションを検討している人</li>
              <li>年収交渉を含めて、内定前後の条件調整を任せたい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスとの併用を検討したい人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>運営会社以外のエージェントも含めて、担当者を動画から選びたい人 →同じ運営会社の<Link href="/review/carinar/" className="text-teal underline">CARINAR</Link>が候補です</li>
              <li>コンサル・M&amp;A・FASの求人を他社とも比べたい人 →<Link href="/review/remedy/" className="text-teal underline">リメディ</Link>や<Link href="/review/newma/" className="text-teal underline">NewMA</Link>も比較対象になります</li>
              <li>公認会計士・税理士・経理として会計分野で転職したい人 →<Link href="/review/rex-advisors/" className="text-teal underline">レックスアドバイザーズ</Link>が候補です</li>
              <li>外資系・管理職の求人を幅広く見たい人 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link>が候補です</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          業界・職種別の選び方は<Link href="/industry/consulting/" className="text-teal underline">コンサル業界の転職エージェント</Link>と<Link href="/type/high-class/" className="text-teal underline">ハイクラス向け転職エージェント</Link>でも解説しています。
        </p>

        <h2>ヤマトヒューマンキャピタル よくある質問</h2>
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
          ヤマトヒューマンキャピタルは、M&amp;A・ファンド、コンサル、金融、大手事業会社、スタートアップを支援領域とする転職エージェントです。
          厚生労働省に登録された就職者数は令和7年度に478人へ増えた一方、6か月以内の離職者の割合も8.8%に上がっています。
          Googleマップの評価は4.6・145件ですが、本文を確認できたのは一部に限られます。求職者の費用はかからないため、キャリア相談で希望する領域の求人と支援内容を確かめたうえで、他の専門特化型エージェントと比べることをおすすめします。
        </p>
        <p className="text-sm text-text-secondary mb-8">
          公式サイト：<a href={OFFICIAL_URL} className="text-teal underline">ヤマトヒューマンキャピタル（yamatohc.co.jp）</a>
          ご利用前に、公式サイトにて最新情報をご確認ください。
        </p>

        <FelmatCta slug="yamato-hc" heading="ヤマトヒューマンキャピタルの公式サイトで無料キャリア相談を申し込む" note="求職者からの手数料はかかりません（公式サイト「求職者のみなさまへ」より）。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">ヤマトヒューマンキャピタルを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/carinar/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              CARINAR（キャリナー）の詳細
            </Link>
            <Link href="/review/remedy/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リメディの詳細
            </Link>
            <Link href="/review/newma/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              NewMA(ニューマ)の詳細
            </Link>
            <Link href="/review/rex-advisors/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              レックスアドバイザーズの詳細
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
