import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const TITLE = "看護roo!転職の評判は？運営会社クイックの認定・規約・求人数の内訳を公式情報で確認【2026年12月】";

export const metadata: Metadata = {
  alternates: { canonical: "/review/kangoroo/" },
  title: TITLE,
  description:
    "看護roo!転職（株式会社クイック運営）の評判を判断する材料として、許可番号・適正事業者認定・利用規約の条文・看護職の紹介手数料の目安・47都道府県の掲載求人数の集計を、公式情報と公的資料で整理しています（2026年12月14日確認）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "看護roo!転職の運営会社・許可番号・認定・求人数の内訳・利用規約の主な条文を、公式サイト・有価証券報告書・日本人材紹介事業協会の公表資料で整理しています。",
  },
};

const CHECKED = "2026年12月14日";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  dateModified: "2026-12-14",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/kangoroo/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "看護roo!転職の評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計や傾向の要約は掲載していません。客観的に確認できる事実として、運営会社の株式会社クイックは厚生労働大臣の許可（有料職業紹介事業 27-ユ-020100）を受けており、日本人材紹介事業協会が公表する「医療・介護・保育分野における適正な有料職業紹介事業者」の一覧（2026年8月3日時点）に医療分野・介護分野の認定事業者として掲載されています（2026年12月14日確認）。",
  },
  {
    q: "看護roo!転職の利用に費用はかかりますか？",
    a: "求職者の費用はかかりません。利用規約第4条で転職相談や求人紹介などのサービスを「無料提供」すると定めており、株式会社クイックの業務運営規定にも「求職者からは手数料を徴収しません」と記載されています。紹介手数料は採用した医療機関などの求人者が負担します（2026年12月14日確認）。",
  },
  {
    q: "看護roo!転職の求人数「257,780件」は、公開されている求人の数ですか？",
    a: "公開求人だけの件数ではありません。公式サイト「看護roo!転職とは」のページでは、この件数の注記（※1）として「職種別に集計した求人数」であり、正看護師と准看護師をまとめて掲載していること、サイト未掲載の求人も含むことが説明されています。当サイトが47都道府県の求人一覧ページに表示された件数を合計したところ、118,583件（81,352施設、一時募集休止中を含む）でした（2026年12月14日確認）。",
  },
  {
    q: "看護roo!に会員登録すれば、転職サポートも受けられますか？",
    a: "受けられません。公式のよくある質問では、看護roo!の会員登録とは別に、転職サポートの利用開始にはエントリーが必要と案内されています。求人の閲覧はエントリーしなくても可能です（2026年12月14日確認）。",
  },
  {
    q: "「エージェント求人」と「直接応募求人」は何が違いますか？",
    a: "公式の転職MyページFAQでは、エージェント求人はキャリアアドバイザーを介して看護roo!から推薦を受ける形の求人、直接応募求人は施設と看護師が直接やり取りする形の求人と説明されています。直接応募求人は転職サポート経由での紹介ができず、同じ求人に2つの経路から応募することもできません（2026年12月14日確認）。",
  },
  {
    q: "転職サポートをやめたい場合や、看護roo!を退会したい場合はどうすればよいですか？",
    a: "公式のよくある質問では、転職サポートの終了は担当者または転職サポート専用のお問い合わせフォームに連絡するよう案内されています。看護roo!のアカウント自体の退会は、ログインしたうえで退会ページから手続きします。アカウントはシフト管理アプリ「ナスカレ」や「看護roo!国試」と共通のため、削除するとそれらのデータも消える点に注意が必要です。利用規約第8条第3項では、求職者から終了の申し出があった場合、合理的な範囲内で速やかにサービスを終了すると定めています（2026年12月14日確認）。",
  },
  {
    q: "担当のキャリアアドバイザーを変更できますか？",
    a: "当サイトが確認した公式のよくある質問・転職MyページFAQ・利用規約には、担当者の変更に関する記載は見当たりませんでした（2026年12月14日確認）。変更を希望する場合は、転職サポート専用のお問い合わせフォームまたは電話窓口（0120-512-919・平日9:00〜18:00）でご確認ください。",
  },
  {
    q: "今の勤務先に転職活動を知られることはありますか？",
    a: "公式の転職MyページFAQでは、応募前の段階で個人名や勤務先など個人を特定できる情報が公開されることはないと説明しており、スカウトサービスで情報を見せたくない施設をブロックする機能があります。ただし利用規約第5条では、非公開設定は本人が特定されないことを保証するものではないと定めています（2026年12月14日確認）。",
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

// 看護roo!転職 都道府県別の求人一覧ページ（/career/<都道府県>/）に表示された「全 N 件（M施設）」。2026年12月14日取得。
// 47都道府県の合計は 118,583件・81,352施設（当サイト集計）。
const PREF_TOTAL = 118583;
const PREF_FACILITY_TOTAL = 81352;
const OFFICIAL_TOTAL = 257780;
const prefTop: { pref: string; slug: string; jobs: number; facilities: number }[] = [
  { pref: "東京都", slug: "tokyo", jobs: 15788, facilities: 11995 },
  { pref: "神奈川県", slug: "kanagawa", jobs: 10161, facilities: 6614 },
  { pref: "愛知県", slug: "aichi", jobs: 9158, facilities: 5333 },
  { pref: "大阪府", slug: "osaka", jobs: 9062, facilities: 6451 },
  { pref: "埼玉県", slug: "saitama", jobs: 6468, facilities: 4277 },
  { pref: "千葉県", slug: "chiba", jobs: 5973, facilities: 3784 },
  { pref: "北海道", slug: "hokkaido", jobs: 5414, facilities: 3714 },
  { pref: "福岡県", slug: "fukuoka", jobs: 5018, facilities: 3429 },
];
const prefBottom: { pref: string; slug: string; jobs: number; facilities: number }[] = [
  { pref: "山梨県", slug: "yamanashi", jobs: 369, facilities: 333 },
  { pref: "高知県", slug: "kochi", jobs: 327, facilities: 254 },
  { pref: "福井県", slug: "fukui", jobs: 292, facilities: 222 },
  { pref: "島根県", slug: "shimane", jobs: 265, facilities: 209 },
  { pref: "鳥取県", slug: "tottori", jobs: 147, facilities: 155 },
];

const OFFICIAL_URL = "https://www.kango-roo.com/career/";
const SERVICE_URL = "https://www.kango-roo.com/career/service/";
const RULE_URL = "https://www.kango-roo.com/career/entry/ruleprivacy";
const FAQ_URL = "https://www.kango-roo.com/faq/";
const MYPAGE_FAQ_URL = "https://faq.kango-roo.com/%e8%bb%a2%e8%81%b7my%e3%83%9a%e3%83%bc%e3%82%b8/p946";
const PROFILE_URL = "https://919.jp/company/profile.php";
const MNGRULE_URL = "https://919.jp/mngrule/";
const EDINET_URL = "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YF5Z.pdf";
const JESRA_URL = "https://www.jesra.or.jp/tekiseinintei/cmn/img/certifications/certifications_list.pdf";
const YURYO_URL = "https://www.jesra.or.jp/yuryoshokai/cmn/file/certifications_list.pdf";
const MHLW_SEARCH_URL = "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&screenId=GICB101010";

const sources = [
  { label: "看護roo!転職 公式サイト（トップページ）", url: OFFICIAL_URL },
  { label: "看護roo!転職「看護roo!転職とは」（求人数の注記・サポート内容）", url: SERVICE_URL },
  { label: "看護roo!転職・派遣就業サポートの利用規約・個人情報保護方針", url: RULE_URL },
  { label: "看護roo! よくある質問", url: FAQ_URL },
  { label: "看護roo! 転職MyページFAQ", url: MYPAGE_FAQ_URL },
  { label: "看護roo!転職「事業所案内」", url: "https://www.kango-roo.com/career/access" },
  { label: "看護roo!転職「看護師派遣で働く」", url: "https://www.kango-roo.com/career/guide/special/36/" },
  { label: "看護roo!転職 都道府県別の求人一覧（例：東京都）", url: "https://www.kango-roo.com/career/tokyo/" },
  { label: "株式会社クイック「会社概要」", url: PROFILE_URL },
  { label: "株式会社クイック「業務運営規定（職業安定法に基づく情報公開）」", url: MNGRULE_URL },
  { label: "株式会社クイック 有価証券報告書（第46期・2026年6月19日提出、EDINET）", url: EDINET_URL },
  { label: "日本人材紹介事業協会「医療・介護・保育分野における適正な有料職業紹介事業者 適正認定事業者一覧」（2026年8月3日時点）", url: JESRA_URL },
  { label: "日本人材紹介事業協会「職業紹介優良事業者認定制度 優良認定事業者一覧」（2026年10月1日時点）", url: YURYO_URL },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function KangorooReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "看護roo!転職の評判" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            看護roo!転職の評判は？運営会社クイックの認定・規約・求人数の内訳を公式情報で確認【2026年12月】
          </h1>
          <p className="text-xs text-text-muted mb-3">最終更新: {CHECKED}（公式サイト・株式会社クイックの会社情報と有価証券報告書・日本人材紹介事業協会の公表資料を{CHECKED}に確認）</p>
          <p className="text-text-secondary leading-relaxed">
            看護roo!（カンゴルー）転職は、東証プライム市場に上場する株式会社クイック（証券コード4318）が運営する看護師・准看護師向けの転職支援サービスです。
            キャリアアドバイザーが求人紹介や条件交渉を行う「エージェント求人」と、施設に直接応募する「直接応募求人」の2つの方法で求人を扱っています。
            本ページでは、評判を判断する材料として、運営会社の許可と認定、公式の求人数の数え方、利用規約の主な条文、紹介手数料の目安を整理しています。
            当サイトでは、出典を確認できない口コミの集計や創作は行っていません。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">看護roo!転職の評判を判断する材料（{CHECKED}確認）</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>厚生労働大臣の許可を受けた有料職業紹介事業者です</strong>。許可番号は27-ユ-020100で、医療・介護分野の「適正な有料職業紹介事業者」の認定事業者一覧に掲載されています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>公式の「取り扱い求人257,780件」は職種別に数えた件数です</strong>。サイト未掲載の求人を含み、47都道府県の一覧ページの表示を合計すると118,583件（一時募集休止中を含む）でした。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の費用はかかりません</strong>。看護職の紹介手数料は、求人者が負担する「概ね20〜35%」と業務運営規定に記載されています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>看護roo!の会員登録と転職サポートは別のエントリーです</strong>。求人の閲覧だけであればエントリーは不要です。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>利用規約で、転職の成功や雇用契約の内容は保証しないと定めています</strong>（第11条）。労働条件は求職者が施設に直接確認する前提です。</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "取り扱い求人（職種別集計・未掲載含む・12/14現在）", value: "257,780件" },
            { label: "47都道府県の一覧ページの合計（当サイト集計）", value: "118,583件" },
            { label: "看護職の紹介手数料の目安（求人者負担）", value: "概ね20〜35%" },
            { label: "求職者の費用", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <h2 id="reviews">看護roo!転職の口コミ・評判の掲載について</h2>
        <p>
          当サイトでは、口コミサイトやSNSの投稿を集計した評判の平均や傾向は掲載していません。投稿の原本と取得日を当サイトで確認できていないためです。
          公式サイトにも利用者の声が掲載されていますが、運営会社が選んで掲載しているものであるため、本ページでは引用していません。
          代わりに、第三者が公表している情報と、運営会社が法令にもとづいて公開している情報を掲載しています。
        </p>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-4">
          <li><strong>日本人材紹介事業協会の認定事業者一覧：</strong>厚生労働省の委託で同協会が運営する認定制度の一覧です。<a href="#certification" className="underline">認定の項目</a>に掲載しています。</li>
          <li><strong>有価証券報告書：</strong>運営会社が金融商品取引法にもとづいて提出している書類で、看護師紹介の位置づけが記載されています。<a href="#company" className="underline">運営会社の項目</a>に掲載しています。</li>
          <li><strong>業務運営規定・利用規約：</strong>手数料の目安や、サービスの終了・保証の範囲を定めた条文です。<a href="#terms" className="underline">規約の項目</a>に条番号つきで整理しています。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={JESRA_URL} rel="nofollow noopener" target="_blank" className="underline">日本人材紹介事業協会 適正認定事業者一覧</a>・
          <a href={EDINET_URL} rel="nofollow noopener" target="_blank" className="underline">株式会社クイック 有価証券報告書（EDINET）</a>・
          <a href={RULE_URL} rel="nofollow noopener" target="_blank" className="underline">看護roo!転職 利用規約</a>。いずれも{CHECKED}確認。
        </p>

        <h2>看護roo!転職の基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>サービス名</th><td className={td}>看護roo!（カンゴルー）転職。看護師・准看護師向けの求人検索サイトと転職サポート（エージェントサービス）</td></tr>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社クイック（東証プライム市場上場・証券コード4318、1980年9月30日設立、資本金3億5,131万円（2026年3月31日現在））</td></tr>
              <tr><th className={th}>代表者</th><td className={td}>代表取締役会長 川口 一郎／代表取締役社長 中井 義貴</td></tr>
              <tr><th className={th}>所在地</th><td className={td}>大阪本社 大阪市北区小松原町2-4 大阪富国生命ビル／東京本社 東京都港区赤坂2-11-7 ATT EAST</td></tr>
              <tr><th className={th}>許可番号</th><td className={td}>有料職業紹介事業 27-ユ-020100</td></tr>
              <tr><th className={th}>認定</th><td className={td}>「医療・介護・保育分野における適正な有料職業紹介事業者」医療分野・介護分野の認定事業者（2026年8月3日時点の一覧に掲載）</td></tr>
              <tr><th className={th}>拠点（事業所案内）</th><td className={td}>東京オフィス・大阪オフィス・名古屋オフィス</td></tr>
              <tr><th className={th}>求人の対象地域</th><td className={td}>全国47都道府県の求人一覧ページあり。派遣サービス（一般労働者派遣事業 派17-010017）は関東・関西エリアのみ</td></tr>
              <tr><th className={th}>取り扱い求人（公式表記）</th><td className={td}>257,780件（12/14現在・職種別に集計・サイト未掲載を含む）</td></tr>
              <tr><th className={th}>求職者の費用</th><td className={td}>無料（利用規約第4条・業務運営規定）</td></tr>
              <tr><th className={th}>電話窓口</th><td className={td}>0120-512-919（平日9:00〜18:00）。LINEでのやり取りにも対応</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={PROFILE_URL} rel="nofollow noopener" target="_blank" className="underline">株式会社クイック「会社概要」</a>・
          <a href="https://www.kango-roo.com/career/access" rel="nofollow noopener" target="_blank" className="underline">看護roo!転職「事業所案内」</a>・
          <a href={SERVICE_URL} rel="nofollow noopener" target="_blank" className="underline">「看護roo!転職とは」</a>・
          <a href="https://www.kango-roo.com/career/guide/special/36/" rel="nofollow noopener" target="_blank" className="underline">「看護師派遣で働く」</a>・
          <a href={JESRA_URL} rel="nofollow noopener" target="_blank" className="underline">適正認定事業者一覧</a>。いずれも{CHECKED}確認。
        </p>

        <h2 id="jobs">公式の求人数「257,780件」の数え方と、都道府県別の掲載件数</h2>
        <p className="text-sm text-text-secondary mb-4">
          公式トップページには「12/14 現在 取り扱い求人 257,780 件 ※1」と表示されています。この注記※1の内容は、トップページではなく「看護roo!転職とは」のページに記載されており、
          「職種別に集計した求人数です。サイトでは見やすさを考慮し、正看護師と准看護師をまとめて掲載しています（サイト未掲載も含む）。」と説明されています。
          つまり、正看護師と准看護師の両方を募集する求人は2件として数えられている可能性があり、サイトで閲覧できる求人の数とは一致しません。
        </p>
        <p className="text-sm text-text-secondary mb-4">
          そこで当サイトでは、47都道府県それぞれの求人一覧ページに表示された件数を{CHECKED}に取得し、合計しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">都道府県</th>
                <th className="text-right px-3 py-2 border-b">掲載求人</th>
                <th className="text-right px-3 py-2 border-b">施設数</th>
                <th className="text-right px-3 py-2 border-b">47都道府県合計に占める割合（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {prefTop.map((p) => (
                <tr key={p.slug}>
                  <td className="px-3 py-2 border-b">{p.pref}</td>
                  <td className="text-right px-3 py-2 border-b">{p.jobs.toLocaleString()}件</td>
                  <td className="text-right px-3 py-2 border-b">{p.facilities.toLocaleString()}施設</td>
                  <td className="text-right px-3 py-2 border-b">{((p.jobs / PREF_TOTAL) * 100).toFixed(1)}%</td>
                </tr>
              ))}
              <tr><td className="px-3 py-2 border-b text-text-muted" colSpan={4}>（中略：上位8都道府県以外の34県のうち、件数の少ない5県を以下に掲載）</td></tr>
              {prefBottom.map((p) => (
                <tr key={p.slug}>
                  <td className="px-3 py-2 border-b">{p.pref}</td>
                  <td className="text-right px-3 py-2 border-b">{p.jobs.toLocaleString()}件</td>
                  <td className="text-right px-3 py-2 border-b">{p.facilities.toLocaleString()}施設</td>
                  <td className="text-right px-3 py-2 border-b">{((p.jobs / PREF_TOTAL) * 100).toFixed(1)}%</td>
                </tr>
              ))}
              <tr className="font-bold">
                <td className="px-3 py-2 border-b">47都道府県の合計</td>
                <td className="text-right px-3 py-2 border-b">{PREF_TOTAL.toLocaleString()}件</td>
                <td className="text-right px-3 py-2 border-b">{PREF_FACILITY_TOTAL.toLocaleString()}施設</td>
                <td className="text-right px-3 py-2 border-b">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-4">
          <li><strong>公式表記との差：</strong>47都道府県の合計118,583件は、公式の取り扱い求人{OFFICIAL_TOTAL.toLocaleString()}件の約{((PREF_TOTAL / OFFICIAL_TOTAL) * 100).toFixed(0)}%です。差は、職種別に数えていることと、サイト未掲載の求人を含むことによるものと考えられますが、内訳は公表されていません。</li>
          <li><strong>募集休止中の求人：</strong>都道府県別の一覧ページには「※一時募集休止中を含む」と注記されており、表示件数のすべてが現在応募できる求人とは限りません。</li>
          <li><strong>地域の偏り：</strong>上位4都府県（東京都・神奈川県・愛知県・大阪府）で合計の約37%を占めます。最も少ない鳥取県は147件でした。地方で転職を検討する場合は、希望地域の件数を事前に確認することをおすすめします。</li>
          <li><strong>更新日：</strong>各ページの表示は2026年12月11日〜13日の更新分です。件数は日々変動します。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={OFFICIAL_URL} rel="nofollow noopener" target="_blank" className="underline">看護roo!転職 公式トップページ</a>・
          <a href={SERVICE_URL} rel="nofollow noopener" target="_blank" className="underline">「看護roo!転職とは」（注記※1）</a>・
          各都道府県の求人一覧ページ（例：<a href="https://www.kango-roo.com/career/tokyo/" rel="nofollow noopener" target="_blank" className="underline">東京都</a>）。{CHECKED}に当サイトが取得・集計。
          他の看護師向けサービスとの件数の比較は<Link href="/industry/nurse/" className="underline">看護師向け転職支援サービスの比較</Link>をご覧ください。
        </p>

        <h2 id="certification">認定制度での位置づけ</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b">制度</th>
                <th className="text-left px-3 py-2 border-b">株式会社クイックの掲載状況</th>
                <th className="text-left px-3 py-2 border-b">一覧の時点</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">医療・介護・保育分野における適正な有料職業紹介事業者の認定制度（厚生労働省委託・日本人材紹介事業協会）</td><td className="px-3 py-2 border-b">医療分野・介護分野の認定企業として掲載。いずれも「2024年度と2025年度の認定事業者」を示す（※）つき。保育分野の一覧には掲載なし</td><td className="px-3 py-2 border-b">2026年8月3日時点</td></tr>
              <tr><td className="px-3 py-2 border-b">職業紹介優良事業者認定制度（厚生労働省委託・日本人材紹介事業協会）</td><td className="px-3 py-2 border-b">優良認定事業者一覧（57社）に社名の記載なし</td><td className="px-3 py-2 border-b">2026年10月1日時点</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-2">
          適正事業者の認定一覧には、2024年度の認定から、早期離職時の返戻金が「求職者が就職後少なくとも6ヶ月以内に離職した場合」を対象としていることが条件になったと注記されています。
          株式会社クイックの業務運営規定にも返戻金制度を設けていると記載されています（期間・率は求人者と個別に定めるとしています）。
          なお、同じクイックグループの株式会社キャリアシステムも、医療分野・介護分野の認定一覧に掲載されています。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={JESRA_URL} rel="nofollow noopener" target="_blank" className="underline">日本人材紹介事業協会「適正認定事業者一覧（社名五十音順）」</a>・
          <a href={YURYO_URL} rel="nofollow noopener" target="_blank" className="underline">同「優良認定事業者一覧（社名五十音順）」</a>・
          <a href={MNGRULE_URL} rel="nofollow noopener" target="_blank" className="underline">株式会社クイック「業務運営規定」</a>（{CHECKED}確認）。
        </p>

        <h2 id="company">運営会社クイックの有価証券報告書で見る看護師紹介の位置づけ</h2>
        <p className="text-sm text-text-secondary mb-3">
          株式会社クイックの第46期（2025年4月1日〜2026年3月31日）有価証券報告書では、看護roo!転職を含む人材紹介は「人材サービス事業」に区分されています。
          看護師紹介だけの売上高は開示されていませんが、次の記載から、同社にとって看護師紹介が主要な事業であることが分かります。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>連結売上高</th><td className={td}>33,924百万円（前年同期比4.4%増）</td></tr>
              <tr><th className={th}>人材サービス事業の売上高</th><td className={td}>23,478百万円（前年同期比3.5%増・連結売上高の約69%（当サイト算出））。営業利益は3,640百万円（同7.2%減）</td></tr>
              <tr><th className={th}>看護領域の取り組み</th><td className={td}>「看護roo!」ブランドの浸透や登録者獲得に向けて、TVCM・ウェブCM・SNSによるプロモーションを強化し、看護師紹介は増収と記載</td></tr>
              <tr><th className={th}>事業等のリスク</th><td className={td}>「人材サービス事業（人材紹介）において看護師紹介業務に注力」していると記載。看護師分野は転職希望者の獲得競争が激しいこと、規制緩和等で人材ニーズが減少した場合に業績へ影響する可能性があることを挙げています</td></tr>
              <tr><th className={th}>季節的な傾向</th><td className={td}>看護師分野で4月入職の割合が高いことを要因として、年度始め（4月）に利益が集中する傾向があると記載</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-2">
          4月入職の割合が高いという記載は、運営会社の業績の季節性として開示されているものです。転職の時期を考える際の参考情報の一つとしてご覧ください。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={EDINET_URL} rel="nofollow noopener" target="_blank" className="underline">株式会社クイック 有価証券報告書 第46期（2026年6月19日提出、EDINET）</a>「事業の内容」「事業等のリスク」「経営成績等の状況の概要」（{CHECKED}確認）。割合は当サイト算出。
        </p>

        <h2 id="terms">利用規約・業務運営規定の主な条文</h2>
        <p className="text-sm text-text-secondary mb-3">
          「看護roo!転職・派遣就業サポートの利用規約」（2009年4月1日制定・最終改定2024年1月23日）と、株式会社クイックの業務運営規定のうち、利用前に確認しておきたい条文を整理しました。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-3 py-2 border-b whitespace-nowrap">条文</th>
                <th className="text-left px-3 py-2 border-b">内容（要旨）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">第1条</td><td className="px-3 py-2 border-b">看護roo!転職は、求人サイト、エージェントサービス（キャリアパートナーによる相談・紹介・折衝の代行など）、ダイレクトサービス（直接応募・スカウト）の総称。当社は電子メール・電話・郵便等で連絡できる</td></tr>
              <tr><td className="px-3 py-2 border-b">第3条第2項・第3項</td><td className="px-3 py-2 border-b">申し込みについて審査を行うことがあり、サービス提供が不適切と判断した場合は利用を断ることができる。判断に関する質問に回答する義務はない</td></tr>
              <tr><td className="px-3 py-2 border-b">第4条</td><td className="px-3 py-2 border-b">転職相談・求人紹介・応募から入職までの折衝の代行などを無料で提供。希望と求人条件の照合について、検討基準や判断の根拠は伝えられない。紹介を受けた施設にエージェントサービスを通さず応募・入職する場合は、事前に当社へ通知する</td></tr>
              <tr><td className="px-3 py-2 border-b">第5条</td><td className="px-3 py-2 border-b">ダイレクトサービスで施設から提供される情報の正確性は保証しない。運営に必要な範囲で施設とのメッセージを閲覧することがある。登録情報を見せたくない施設を非公開に設定できるが、本人が特定されないことは保証しない</td></tr>
              <tr><td className="px-3 py-2 border-b">第8条第3項</td><td className="px-3 py-2 border-b">求職者からサービス終了の申し出があった場合、合理的な範囲内で速やかに終了する</td></tr>
              <tr><td className="px-3 py-2 border-b">第11条第3項・第4項</td><td className="px-3 py-2 border-b">転職の成功を保証するものではない。入職後の仕事内容や労働条件は求職者が施設に直接確認して雇用契約を結ぶ。当社は施設に確認するが、雇用契約の内容を最終的に保証するものではない</td></tr>
              <tr><td className="px-3 py-2 border-b">第14条</td><td className="px-3 py-2 border-b">規約の変更は、サイト上に2週間掲載した後、すべての求職者が了承したものとみなす（第6条の個人情報の取り扱いを除く）</td></tr>
              <tr><td className="px-3 py-2 border-b">業務運営規定（手数料）</td><td className="px-3 py-2 border-b">看護職の紹介手数料は「概ね20〜35%」で、地域や採用難易度等により求人者と個別に定める。手数料の負担者は求人者で、求職者からは徴収しない</td></tr>
              <tr><td className="px-3 py-2 border-b">業務運営規定（紹介）</td><td className="px-3 py-2 border-b">紹介した求職者に対し、就業した日から2年間、当社から転職勧奨はしない</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-2">
          第4条の「紹介を受けた施設に独自に応募する場合は事前に通知する」という定めは、他のサービスや施設のホームページから同じ施設に応募する場合にも関係します。
          複数のサービスを併用する場合は、応募済みの施設を担当者に伝えておくことをおすすめします。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={RULE_URL} rel="nofollow noopener" target="_blank" className="underline">看護roo!転職・派遣就業サポートの利用規約</a>・
          <a href={MNGRULE_URL} rel="nofollow noopener" target="_blank" className="underline">株式会社クイック「業務運営規定（職業安定法に基づく情報公開）」</a>（{CHECKED}確認）。要旨は当サイトがまとめたもので、正確な文言は原文をご確認ください。
        </p>

        <h2>個人情報の取り扱いで確認しておきたい点</h2>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>施設への開示：</strong>求人施設への個人情報の開示は、本人の意思表示または承諾にもとづいて行うとしています。転職MyページFAQでは、応募前の段階で個人名や勤務先など個人を特定できる情報が公開されることはないと説明しています。</li>
          <li><strong>施設のブロック：</strong>スカウトサービスでは、情報を見せたくない施設を施設単位でブロックできます（法人単位のブロックはなく、施設名で検索して選択する方法が案内されています）。</li>
          <li><strong>グループ会社との共同利用：</strong>取得した個人情報を株式会社キャリアシステムおよび株式会社クイックケアジョブズと共同利用することがあると記載されています。</li>
          <li><strong>通話の録音：</strong>利用目的の範囲で、通話やオンライン会議の内容を録音・録画する場合があると記載されています。</li>
          <li><strong>提出書類：</strong>郵送・持参した履歴書や職務経歴書は、紹介や採用の結果を問わず返却しないとしています。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={RULE_URL} rel="nofollow noopener" target="_blank" className="underline">「個人情報の取り扱いについて」</a>・
          <a href={MYPAGE_FAQ_URL} rel="nofollow noopener" target="_blank" className="underline">転職MyページFAQ</a>（{CHECKED}確認）。
        </p>

        <h2>公式サイトで確認できるサポート内容と利用の流れ</h2>
        <ol className="space-y-2 text-sm text-text-secondary list-decimal pl-5 mb-3">
          <li><strong>求人を探す：</strong>エントリーせずに求人を閲覧できます。メールアドレスのみの会員登録で、新着求人の通知や履歴書・職務経歴書の作成機能を利用できます。</li>
          <li><strong>転職サポートにエントリーする：</strong>看護roo!の会員登録とは別に、転職サポートへのエントリーが必要です。エントリー後、キャリアアドバイザーが希望条件を確認します。</li>
          <li><strong>相談・求人紹介：</strong>求人に載っていない職場の情報や、募集状況、転職の時期などを相談できると案内しています。LINEでのやり取りにも対応しています。</li>
          <li><strong>応募・面接：</strong>エージェント求人では、応募書類の添削、面接対策、面接日程の調整や施設とのやり取りを任せることができます。直接応募求人は、Myページのメッセージ機能で施設と直接やり取りします。</li>
          <li><strong>内定・条件交渉：</strong>内定時の給与や条件について、キャリアアドバイザーが施設の採用担当者に確認・交渉すると案内しています。</li>
        </ol>
        <p className="text-sm text-text-secondary mb-2">
          直接応募求人に応募した後で、同じ求人を転職サポート経由に切り替えることはできません。キャリアアドバイザーの支援を受けたい場合は、先に転職サポートへエントリーしてから応募することをおすすめします。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href={SERVICE_URL} rel="nofollow noopener" target="_blank" className="underline">「看護roo!転職とは」</a>・
          <a href={FAQ_URL} rel="nofollow noopener" target="_blank" className="underline">看護roo! よくある質問</a>・
          <a href={MYPAGE_FAQ_URL} rel="nofollow noopener" target="_blank" className="underline">転職MyページFAQ</a>（{CHECKED}確認）。上記は公式の案内であり、当サイトがサービスを利用して確かめた内容ではありません。
        </p>

        <h2>看護roo!転職の評判をご自身で確かめる方法</h2>
        <ol className="space-y-2 text-sm text-text-secondary list-decimal pl-5 mb-3">
          <li><strong>厚生労働省の登録情報を見る：</strong><a href={MHLW_SEARCH_URL} rel="nofollow noopener" target="_blank" className="underline">「人材サービス総合サイト」</a>で許可番号27-ユ-020100を検索すると、就職者数や6か月以内の離職者数、手数料の実績を確認できます。株式会社クイックは看護師以外の人材紹介も同じ許可番号で行っているため、表示される値は会社全体のものです。</li>
          <li><strong>希望地域の掲載件数を見る：</strong>公式の257,780件は職種別の集計で未掲載求人を含みます。希望する都道府県の一覧ページで、募集休止中を含む件数であることを踏まえて確認してください。</li>
          <li><strong>口コミは投稿日と件数を確認する：</strong>口コミサイトやSNSの評価は、件数が少ない場合や投稿が古い場合は参考程度にとどめることをおすすめします。</li>
          <li><strong>エントリー後の連絡で確認する：</strong>担当者の対応地域、連絡手段（電話・LINE）、紹介を受けられる求人の数を最初の連絡で確認すると、合わない場合も早めに判断できます。</li>
          <li><strong>公的な窓口と併用する：</strong>都道府県ナースセンター（eナースセンター）は、手数料を受け取らない無料職業紹介事業です。違いは<Link href="/industry/nurse/" className="underline">看護師向け転職支援サービスの比較</Link>で整理しています。</li>
        </ol>
        <p className="text-sm text-text-secondary mb-8">
          ご利用前に、公式サイトにて最新情報をご確認ください。
        </p>

        <h2>看護roo!転職が向いている人・他サービスと併用したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>キャリアアドバイザーに条件交渉や日程調整を任せたい人</li>
              <li>エージェント経由と直接応募の両方の求人を比較したい人</li>
              <li>首都圏・東海・関西など求人の多い地域で転職したい人</li>
              <li>相談の連絡をLINEで行いたい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスとの併用を検討したい人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>掲載件数の少ない県で転職したい人 →<Link href="/industry/nurse/" className="text-teal underline">看護師向け転職支援サービスの比較</Link>で他サービスやナースセンターもご確認ください</li>
              <li>介護施設での勤務も検討したい人 →<Link href="/review/levwell-kaigo/" className="text-teal underline">レバウェル介護</Link></li>
              <li>医療・介護の求人を自分で検索して応募したい人 →<Link href="/review/jobsoelu/" className="text-teal underline">ジョブソエル</Link></li>
            </ul>
          </div>
        </div>

        <h2>看護roo!転職 よくある質問</h2>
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
          看護roo!転職は、東証プライム上場の株式会社クイックが厚生労働大臣の許可（27-ユ-020100）を受けて運営する看護師向けの転職支援サービスで、医療分野・介護分野の適正な有料職業紹介事業者の認定一覧に掲載されています。
          公式の取り扱い求人257,780件は職種別の集計で未掲載求人を含み、47都道府県の一覧ページの合計は118,583件（当サイト集計）でした。
          求職者の費用はかかりませんが、利用規約では転職の成功や雇用契約の内容を保証しないと定めているため、労働条件はご自身でも施設に確認したうえでご判断ください。
        </p>
        <p className="text-sm text-text-secondary mb-8">
          公式サイト：<a href={OFFICIAL_URL} rel="nofollow noopener" target="_blank" className="text-teal underline">看護roo!転職（www.kango-roo.com/career/）</a>
          ご利用前に、公式サイトにて最新情報をご確認ください。
        </p>

        <h2>出典一覧</h2>
        <ul className="space-y-1 text-xs text-text-muted list-disc pl-5 mb-8">
          {sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} rel="nofollow noopener" target="_blank" className="underline">{s.label}</a>（{CHECKED}確認）
            </li>
          ))}
        </ul>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">看護roo!転職を他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/mynavi-kangoshi/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              マイナビ看護師の評判
            </Link>
            <Link href="/industry/nurse/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              看護師向け転職支援サービスの比較
            </Link>
            <Link href="/review/levwell-kaigo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              レバウェル介護の詳細
            </Link>
            <Link href="/review/jobsoelu/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ジョブソエルの詳細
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
