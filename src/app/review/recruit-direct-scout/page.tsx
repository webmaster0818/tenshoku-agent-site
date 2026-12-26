import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import TcsCta from "@/components/TcsCta";

const TITLE = "リクルートダイレクトスカウトの評判・口コミは？App Storeのレビュー42件を集計【2026年12月】";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "リクルートダイレクトスカウトの評判・口コミを、App Storeの評価4.4（1,264件）と文章つきレビュー42件の集計で確認しました。スカウトの量や質への不満、使いやすさの評価、年収帯別の求人件数、費用、登録前の注意点をまとめています（2026年12月24日確認）。",
  alternates: { canonical: "/review/recruit-direct-scout/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "App Storeの評価、公式サイト・会員規約・運営会社の手数料表、厚生労働省の登録情報、公式の求人検索の件数にもとづいて、リクルートダイレクトスカウトの特徴と注意点を整理しています。",
  },
};

const CHECKED = "2026年11月27日";
// App Storeの評価・レビューと、公式の求人検索の件数を取り直した日
const UPDATED = "2026年12月24日";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  dateModified: "2026-12-26",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/recruit-direct-scout/" },
  inLanguage: "ja",
};

// 公式の求人検索（年収別の求人一覧）に表示された件数。2026年12月24日に当サイトが確認
const TOTAL_200 = 615502;
const incomeBands = [
  { label: "200万円以上", v: 615502 },
  { label: "400万円以上", v: 574831 },
  { label: "600万円以上", v: 399069 },
  { label: "800万円以上", v: 247589 },
  { label: "1,000万円以上", v: 121945 },
  { label: "1,400万円以上", v: 47829 },
  { label: "2,000万円以上", v: 9364 },
];

// App Storeの文章つきレビュー42件（2024-05-02〜2026-12-17・2026-12-24に取得）を当サイトが分類
const appReviews = [
  { k: "アプリの使いにくさ・不具合", v: 23, d: "求人や新着の絞り込みが弱い、辞退した求人が一覧に残る、更新を繰り返し求められる" },
  { k: "スカウトが多すぎる・希望に合わない", v: 16, d: "希望と違う職種のスカウトが届く、量が多く必要なやり取りが埋もれる" },
  { k: "企業からの直接のスカウトが少ない", v: 7, d: "届くスカウトの多くが転職エージェントからで、企業からは少ない" },
  { k: "操作のしやすさ・見やすさを評価", v: 4, d: "担当者とのやり取りがしやすい、画面が見やすい、辞退や応募の操作が簡単" },
];

const faqData = [
  {
    q: "リクルートダイレクトスカウトの評判は良いですか？",
    a: "App Storeの公式アプリの評価は5点満点中4.4（1,264件・2026年12月24日取得）です。一方、文章つきのレビュー42件（2024年5月〜2026年12月）に限ると平均1.9で、1点が27件ありました（当サイト集計）。不満はスカウトの量の多さと希望に合わない内容、アプリの使いにくさに集まり、評価する声は画面の見やすさややり取りのしやすさが中心です。",
  },
  {
    q: "リクルートダイレクトスカウトは無料ですか？有料プランはありますか？",
    a: "求職者が支払う料金はありません。公式サイトでは「無料登録」と案内しており、運営会社の手数料表では、紹介サービスの手数料（職業紹介が成功した場合の標準は求職者の年間賃金の35%）も、それに付随するサービスの手数料も、負担者は求人者と定められています（2026年12月26日確認）。",
  },
  {
    q: "運営会社はリクルートですか？",
    a: "会員規約第1条では、運営会社を株式会社インディードリクルートパートナーズとしています。同社の会社概要では、2025年4月1日に株式会社リクルートより分割して創業したと記載されています。厚生労働省の人材サービス総合サイトでの有料職業紹介事業の許可番号は13-ユ-317880（許可年月日 令和7年4月1日）です。",
  },
  {
    q: "スカウトを止めることはできますか？",
    a: "会員規約第1条に「本サービスの利用中は、スカウトの受信を停止することはできません。」とあります。特定の企業・エージェントに対しては、ブロック機能でレジュメを非公開に設定できます（会員規約第6条）。",
  },
  {
    q: "現在の勤務先に登録が知られることはありませんか？",
    a: "公式サイトの「よくあるご質問」では、氏名・生年月日・住所など本人を特定できる情報は表示されず、スカウトに返信したときに初めて企業やエージェントに公開されると案内されています。勤務先をブロック機能で指定すると、その企業には匿名のレジュメも非公開になります。ただし会員規約第6条では、社名変更・組織再編などの場合や設定直後は、ブロックした企業にレジュメが公開されることがあると定めています。法人番号のない個人事業主はブロックの対象に指定できません。",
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

const sources = [
  { label: "リクルートダイレクトスカウト 公式サイト", url: "https://directscout.recruit.co.jp/" },
  { label: "リクルートダイレクトスカウト サービス紹介", url: "https://about.directscout.recruit.co.jp/" },
  { label: "リクルートダイレクトスカウト 会員規約（2025年4月1日改定）", url: "https://cdn.p.recruit.co.jp/terms/rds-t-1003/index.html" },
  { label: "リクルートダイレクトスカウト 求人検索（200万円以上の求人一覧）", url: "https://directscout.recruit.co.jp/job_search/inc_002" },
  { label: "株式会社インディードリクルートパートナーズ 会社概要", url: "https://www.indeedrecruit-partners.co.jp/about/profile/" },
  { label: "株式会社インディードリクルートパートナーズ 事業許可内容について（手数料表）", url: "https://www.indeedrecruit-partners.co.jp/license-epb/" },
  { label: "App Store「リクルートのハイクラス転職ならリクルートダイレクトスカウト」", url: "https://apps.apple.com/jp/app/id6479983775" },
  { label: "厚生労働省 人材サービス総合サイト（職業紹介事業者の検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "リクルートダイレクトスカウトの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">{TITLE}</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "4.4", l: "App Storeの評価（5点満点・1,264件）" },
              { v: "無料", l: "求職者の手数料なし（手数料は求人者の負担・運営会社の手数料表）" },
              { v: "64.8%", l: "公開求人のうち年収600万円以上の割合（当サイト集計）" },
              { v: "13-ユ-317880", l: "有料職業紹介事業の許可番号（厚生労働省）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            リクルートダイレクトスカウトは、レジュメを登録すると<strong>企業や転職エージェントからスカウトが届く会員制の転職スカウトサービス</strong>です。
            App Storeの公式アプリの評価は5点満点中4.4（1,264件）ですが、文章つきのレビュー42件に限ると平均1.9で、<strong>スカウトの多さや希望に合わない内容への不満</strong>が目立ちます（当サイト集計）。求職者の利用は無料で、手数料は求人者が負担します。
            一方で、会員規約上<strong>スカウトの受信は停止できない</strong>こと、<strong>ブロック機能にも例外がある</strong>ことなど、登録前に確認しておきたい仕様があります。
            当サイトでは、公式の求人検索で年収帯別の件数を数え、掲載求人の年収の分布も確認しました。
          </p>
          <p className="text-xs text-text-muted mt-3">数値は{CHECKED}に公式サイト・会員規約・運営会社のサイト・App Store・厚生労働省の人材サービス総合サイトで当サイトが確認した値です（App Storeの評価・レビューと求人件数は{UPDATED}に、公式サイト・会員規約・運営会社の手数料表の記載は2026年12月26日に確認し直しました）。当サイトでは口コミ・数値の創作は行っていません。</p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span>App Storeの評価は<strong>4.4（1,264件）</strong>、文章つきのレビュー42件の平均は<strong>1.9</strong>です。不満はスカウトの多さ・希望とのずれ（16件）と、アプリの使いにくさ・不具合（23件）に集まっています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span>求職者の費用は<strong>かかりません</strong>。紹介手数料は求人者が負担します（運営会社の手数料表）。有料プランがある<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>とはこの点が異なります。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span>公開求人のうち年収600万円以上は<strong>64.8%</strong>、1,000万円以上は<strong>19.8%</strong>でした（当サイトが公式の求人検索で集計）。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span>スカウトの受信は停止できません（会員規約第1条）。担当者から求人を紹介してほしい場合は、<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>などの転職エージェントが向いています。</span>
            </li>
          </ul>
        </div>

        <h2>リクルートダイレクトスカウトの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>サービスの種類</th><td className={td}>会員制の転職スカウトサービス。会員規約第1条では「職業紹介事業として運営するサービス」と定めています</td></tr>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社インディードリクルートパートナーズ（東京都千代田区丸の内・資本金2億円・従業員5,283人（2026年4月1日現在））。2025年4月1日に株式会社リクルートより分割して創業</td></tr>
              <tr><th className={th}>許可番号</th><td className={td}>有料職業紹介事業 13-ユ-317880（許可年月日 令和7年4月1日・取扱職種 全職種・取扱地域 国内・職業紹介優良事業者）</td></tr>
              <tr><th className={th}>料金</th><td className={td}>求職者の手数料はなし。手数料の負担者は求人者で、紹介手数料の標準は求職者の年間賃金の35%（運営会社の手数料表）</td></tr>
              <tr><th className={th}>主な機能</th><td className={td}>企業・転職エージェントからのスカウト受信、求人検索、チャットでのやりとり（会員規約第3条）</td></tr>
              <tr><th className={th}>公開求人数</th><td className={td}>年収200万円以上で検索した件数は615,502件（{UPDATED}に当サイトが公式の求人検索で確認）</td></tr>
              <tr><th className={th}>会員数</th><td className={td}>公式サイト・サービス紹介に会員数やヘッドハンター数の記載は確認できませんでした</td></tr>
              <tr><th className={th}>利用できない人</th><td className={td}>日本以外に居住している人（長期の海外出張を含む）、年齢の基準に満たない人（会員規約第8条）</td></tr>
              <tr><th className={th}>アプリ</th><td className={td}>iOS版は2024年4月公開・最新バージョン1.21.0（2026年11月16日公開）。Android版もあります</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          出典：リクルートダイレクトスカウト 公式サイト・会員規約、株式会社インディードリクルートパートナーズ 会社概要・事業許可内容について、厚生労働省 人材サービス総合サイト（令和8年11月1日現在の表示）、App Store。
        </p>

        <TcsCta slug="recruit-direct-scout" heading="リクルートダイレクトスカウトの公式サイト" />

        <h2>リクルートダイレクトスカウトの口コミ（App Storeのレビュー42件の集計）</h2>
        <p>
          App Storeの公式アプリ「リクルートのハイクラス転職ならリクルートダイレクトスカウト」（販売元 INDEED RECRUIT PARTNERS, CO., LTD.）の評価は、5点満点中4.4（評価件数1,264件）です（{UPDATED}に取得）。
          このうち、文章つきのレビューとして取得できた42件（2024年5月2日〜2026年12月17日）を当サイトで1件ずつ読み、内容を分類しました。点数の内訳は、5点4件・4点3件・3点5件・2点3件・1点27件で、平均は1.9です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">内容</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-left rounded-tr-lg">主な内容</th>
              </tr>
            </thead>
            <tbody>
              {appReviews.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v}件</td>
                  <td className="p-3">{x.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-4">
          点数だけの評価を含む全体（4.4）と、文章つきのレビュー（1.9）には大きな差があります。文章を書くのは不満を感じた人に偏りやすいため、どちらか一方で判断せず、不満の内容が自分の使い方に当てはまるかどうかで見るとよいでしょう。
          スカウトが多すぎると感じた場合は、メールの配信設定と、企業・エージェントごとのブロック設定で減らせます（スカウトの受信そのものは停止できません）。
        </p>
        <p className="text-xs text-text-muted mb-10">
          ※1件に複数の内容があるため、件数の合計は42件になりません。分類は当サイトが行ったもので、App Storeの公式の集計ではありません。4.4という評価は主にアプリへの評価で、転職の結果を評価したものではありません。口コミサイト・比較サイトの独自アンケートは回答者数や集計方法を確認できないため、当サイトでは根拠にしていません。
        </p>

        <h2>公開求人の年収の分布（当サイト集計）</h2>
        <p>
          公式の求人検索で、年収の条件だけを指定して表示された件数を当サイトで確認しました。「200万円以上」の件数を全体とみなし、各年収帯の割合を計算しています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年収の条件</th>
                <th className="p-3 text-right">表示件数</th>
                <th className="p-3 text-right rounded-tr-lg">200万円以上に占める割合</th>
              </tr>
            </thead>
            <tbody>
              {incomeBands.map((x) => (
                <tr key={x.label} className="border-b border-gray-100">
                  <td className="p-3">{x.label}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v.toLocaleString()}件</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.v / TOTAL_200) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-2">
          年収600万円以上の求人が6割強を占める一方、600万円未満の求人も約22万件（200万円以上の件数から600万円以上の件数を差し引いた値）あります。1,000万円以上は約5件に1件です。
        </p>
        <p className="text-xs text-text-muted mb-10">
          ※{UPDATED}に当サイトが確認した値で、件数は日々変動します（2026年11月27日の確認では、200万円以上が642,023件、600万円以上の割合は64.4%でした）。公開求人の件数であり、非公開求人やスカウトで届く求人は含みません。年収は求人に記載された想定年収の範囲によって判定されているとみられ、検索条件の判定方法は公式に説明されていないため、割合は目安としてご覧ください。
        </p>

        <h2>スカウトの仕組み</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "返信するまで個人を特定できる情報は表示されない", d: "公式サイトの「よくあるご質問」では、企業やエージェントにはレジュメの基本属性・スキル・職務経験などが表示され、氏名・生年月日・住所など本人を特定できる情報は、スカウトに返信したときに初めて公開されると案内されています。会員規約第2条では、性別・メールアドレス・電話番号なども非公開の項目に挙げています（年齢と都道府県は表示されます）。" },
            { t: "返信すると面談を受けられる", d: "公式サイトの「よくあるご質問」では、スカウトに返信したあとは、企業担当者またはエージェントとの面談を必ず受けられると案内されています。ただし会員規約第8条では、スカウトの受信や面談、推薦などを保証するものではないと定めており、求人の停止など求人企業等の状況によっては選考が行われないことがあるとしています。" },
            { t: "やりとりは企業・エージェントとチャットで行う", d: "公式サイトでは、企業やエージェントとのやりとりはチャットで行うと案内されています。会員規約第8条では、求人情報の内容は求人企業等に直接問い合わせること、選考を辞退する場合は自分で求人企業等に連絡することを定めています。" },
            { t: "サービスがレジュメと求人を分析しておすすめする", d: "公式サイトでは、リクルートダイレクトスカウトがレジュメや求人情報を分析し、企業やエージェントに求職者をおすすめすると説明しています。会員規約第8条では、企業等に匿名のレジュメを表示する際、性別は表示しないと定めています。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>会員規約で確認しておきたい点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "スカウトの受信は停止できない", d: "会員規約第1条に「本サービスの利用中は、スカウトの受信を停止することはできません。」とあります。また第1条では、サービスに関する情報やスカウト受信の通知をメールやアプリのプッシュ通知で送ることがあると定めています。" },
            { t: "ブロック設定にも例外がある", d: "会員規約第6条では、ブロックした企業に社名変更や組織再編があった場合や、設定の直後には、レジュメが公開されてスカウトが届く場合があると定めています。個人事業主など法人番号のない企業等は指定できません。" },
            { t: "「気になる」は取り消せない", d: "求人に「気になる」を押すと、興味があることが企業・エージェントに伝わり、レジュメが閲覧される可能性が高まります。一度押すと取り消せず、興味を示した状態が続きます（会員規約第10条）。" },
            { t: "1年以上ログインしないとアカウントが削除されることがある", d: "会員規約第5条では、1年以上ログインしない状態が続くと、アカウントやメッセージが削除される場合があると定めています。企業等に提供したレジュメの削除は、運営会社ではなく企業等に直接依頼する必要があります（第6条）。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>運営会社の職業紹介の実績（厚生労働省の公表値）</h2>
        <p className="mb-2">
          厚生労働省の人材サービス総合サイトでは、株式会社インディードリクルートパートナーズ（許可番号13-ユ-317880）の令和7年度の情報登録として、職業紹介による就職者数（4か月以上の有期雇用と無期雇用の合計）は87,754人、うち無期雇用は83,999人です。
          無期雇用で就職後6か月以内に離職した人は5,144人で、無期雇用の就職者に占める割合は約6.1%（当サイトで計算）です（令和8年11月1日現在の表示）。
        </p>
        <p className="text-xs text-text-muted mb-10">
          ※この値は同社の職業紹介事業全体のもので、リクルートダイレクトスカウト経由の転職者数ではありません。同サイトには、営業の職業31.4%、一般事務・秘書・受付の職業32.0%など、職種別の手数料実績率も登録されています。
        </p>

        <h2>ビズリーチ・リクルートエージェントとの違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">リクルートダイレクトスカウト</th>
                <th className="p-3 text-left">ビズリーチ</th>
                <th className="p-3 text-left rounded-tr-lg">リクルートエージェント</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">形態</td><td className="p-3">スカウト型</td><td className="p-3">スカウト型</td><td className="p-3">転職エージェント（担当者が紹介）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求職者の費用</td><td className="p-3">無料（手数料は求人者の負担）</td><td className="p-3">無料プランと有料プラン</td><td className="p-3">無料</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求人への応募</td><td className="p-3">スカウトを受けた求人のみ</td><td className="p-3">プランにより異なる</td><td className="p-3">紹介を受けた求人に応募</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※ビズリーチ・リクルートエージェントの内容は、当サイトの<Link href="/review/bizreach/" className="text-teal underline">ビズリーチの解説</Link>・<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェントの解説</Link>にもとづきます。料金・提供範囲は変更される場合があるため、ご利用前に各公式サイトにて最新情報をご確認ください。
        </p>

        <h2>リクルートダイレクトスカウトが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>費用をかけずに、企業・エージェントからのスカウトで自分の市場価値を確かめたい人</li>
              <li>在職中で、匿名のレジュメを登録してスカウトを待ちながら転職活動を進めたい人</li>
              <li>年収600万円以上の求人を中心に探したい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>既卒・フリーター・第二新卒で正社員就職の支援を受けたい人 →<Link href="/review/dym-shushoku/" className="text-teal underline">DYM就職（現ミーツカンパニー）</Link></li>
              <li>担当者に求人を紹介してほしい人 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>・<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link></li>
              <li>他のスカウト型と比べたい人 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>・<Link href="/review/miidas/" className="text-teal underline">ミイダス</Link></li>
              <li>ハイクラス向けのサービスを一覧で比べたい人 →<Link href="/type/high-class/" className="text-teal underline">ハイクラス向けエージェント</Link></li>
            </ul>
          </div>
        </div>

        <h2>リクルートダイレクトスカウト よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          リクルートダイレクトスカウトは、インディードリクルートパートナーズが運営する、求職者は無料で使える転職スカウトサービスで、App Storeの評価は4.4（1,264件）、文章つきのレビュー42件の平均は1.9です。公開求人の64.8%が年収600万円以上でした。
          スカウトの受信を停止できないこと、「気になる」は取り消せないこと、ブロック機能に例外があることを確認したうえでご利用ください。担当者からの紹介も受けたい場合は、<Link href="/compare/agent-vs-site/" className="text-teal underline">エージェントと転職サイトの比較</Link>もあわせてご覧ください。
        </p>

        <TcsCta slug="recruit-direct-scout" heading="リクルートダイレクトスカウトの公式サイト" />

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">{CHECKED}に当サイトで内容を確認しています。App Storeの評価・レビューと公式の求人検索の件数は{UPDATED}に取り直し、公式サイト・会員規約・運営会社の手数料表の記載は2026年12月26日に確認し直しました。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
