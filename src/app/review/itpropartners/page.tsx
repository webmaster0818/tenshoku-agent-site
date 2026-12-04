import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "ITプロパートナーズの評判は？案件1.1万件・週3日以下1,281件・リモート中心72.6%を公式サイトで確認【2026年12月】",
  description:
    "ITプロパートナーズの週2〜3日案件・リモート案件・マージン・支払いサイトを公式サイトの案件検索と利用規約で確認しました。掲載11,195件のうち週3日以下は1,281件、フルリモート・基本リモートは8,131件です（2026年12月5日）。",
  alternates: { canonical: "/review/itpropartners/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ITプロパートナーズの評判は？週3日以下・リモート案件の件数を公式で確認【2026年12月】",
    description: "公式の案件検索の件数、利用規約、運営会社の許可情報、内閣官房のフリーランス実態調査にもとづく注意点をまとめています。",
  },
};

const CHECKED = "2026年12月5日";
const link = "text-teal font-bold hover:underline";

// 公式の案件検索（itpropartners.com/job）の「N件中」表示（2026年12月5日取得）
const TOTAL = 11195;
const REMOTE = 8131; // フルリモート・フルリモート（自社オフィス利用可能）・基本リモート一部出社
const FULL_REMOTE = 5302; // フルリモート・フルリモート（自社オフィス利用可能）
const WEEK3 = 1281; // 稼働日数 週1日・週2日・週3日 を同時に指定
const WEEK = [
  { k: "週1日", v: 363 },
  { k: "週2日", v: 476 },
  { k: "週3日", v: 1034 },
];
// 内閣官房「フリーランス実態調査結果」（令和2年5月）
const CAS = [
  { k: "仕事の獲得手段として仲介事業者を活用している", v: "21.5%", n: "7,478" },
  { k: "仲介事業者の利用者のうち、仲介事業者とのトラブルを経験したことがある", v: "20.9%", n: "1,611" },
  { k: "トラブルの内容：一方的に条件を変更された", v: "53.0%", n: "336" },
  { k: "トラブルの内容：事前に明示されていない仲介手数料を徴収された・提示額と異なった", v: "29.5%", n: "336" },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

const faqData = [
  {
    q: "ITプロパートナーズの評判は良いですか、悪いですか？",
    a: `当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、公式の案件検索には${CHECKED}時点で${TOTAL.toLocaleString("ja-JP")}件が掲載され、稼働日数を週3日以下に絞ると${WEEK3.toLocaleString("ja-JP")}件（${pct(WEEK3, TOTAL)}）でした。マージン率は公開されていません。`,
  },
  {
    q: "週2日・週3日の案件はどのくらいありますか？",
    a: `公式の案件検索で稼働日数ごとに絞り込むと、週1日${WEEK[0].v}件・週2日${WEEK[1].v}件・週3日${WEEK[2].v.toLocaleString("ja-JP")}件でした（${CHECKED}）。1つの案件に複数の稼働日数が設定されている場合があるため、週1〜3日をまとめて指定した件数は${WEEK3.toLocaleString("ja-JP")}件です。運営会社の自社メディアには「約7,800件のうち半分以上が週2～3日」という記載がありますが、当サイトが確認した検索結果の件数とは一致しません。`,
  },
  {
    q: "ITプロパートナーズの利用に料金はかかりますか？",
    a: "利用規約 第4条1項に「本サービスの利用料金は無料です。」と記載されています。",
  },
  {
    q: "ITプロパートナーズのマージンは何％ですか？",
    a: "公式サイトのサービス紹介・利用規約に、マージン率の数値は記載されていません。運営会社の自社メディアでは、フリーランスエージェントのマージン率は「基本的に非公開」と説明されています。",
  },
  {
    q: "報酬はいつ支払われますか？",
    a: "サービス紹介・利用規約には支払いサイトの記載が見当たりませんでした。運営会社の自社メディアの比較表では「月末締めの翌20日払い」と記載されています。契約前に、案件ごとの契約書で支払期日を確認することをおすすめします。",
  },
  {
    q: "企業と直接契約に切り替えることはできますか？",
    a: "利用規約 第6条で、本サービスを通じて紹介を受けたクライアントとサービス外で直接契約することは禁止されています。契約更新や単価交渉は、ITプロパートナーズを通じて行う形になります。",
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
  { label: "ITプロパートナーズ 公式サイト（サービス内容・利用の流れ）", url: "https://itpropartners.com/" },
  { label: "ITプロパートナーズ 案件検索（総件数・リモート・稼働日数の絞り込み件数）", url: "https://itpropartners.com/job" },
  { label: "ITプロパートナーズ 案件詳細の例（業務形態 業務委託（準委任））", url: "https://itpropartners.com/job/detail/23234" },
  { label: "ITプロパートナーズ 利用規約（第4条 利用料金・第6条 直接契約の禁止）", url: "https://itpropartners.com/rule" },
  { label: "ITプロパートナーズ 運営会社の自社メディア（マージン・支払いサイトの記載）", url: "https://itpropartners.com/blog/14129/" },
  { label: "株式会社Hajimari 会社概要（設立・資本金・許可番号・沿革）", url: "https://hajimari.inc/company" },
  { label: "PR TIMES 株式会社Hajimari「登録するフリーランスのプロ人材が80,000名を突破」（2023年11月6日）", url: "https://prtimes.jp/main/html/rd/p/000000176.000031819.html" },
  { label: "e-Gov法令検索 特定受託事業者に係る取引の適正化等に関する法律（令和5年法律第25号）", url: "https://laws.e-gov.go.jp/law/505AC0000000025" },
  { label: "内閣官房 フリーランス実態調査結果（令和2年5月）", url: "https://www.cas.go.jp/jp/seisaku/atarashii_sihonsyugi/freelance/dai1/siryou13.pdf" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "ITプロパートナーズの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ITプロパートナーズの評判は？案件1.1万件・週3日以下1,281件・リモート中心72.6%を公式サイトで確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${TOTAL.toLocaleString("ja-JP")}件`, l: `案件検索の掲載件数（${CHECKED}）` },
              { v: `${WEEK3.toLocaleString("ja-JP")}件`, l: `週3日以下で絞り込んだ件数（${pct(WEEK3, TOTAL)}）` },
              { v: pct(REMOTE, TOTAL), l: "フルリモート・基本リモートの割合（当サイト計算）" },
              { v: "非公開", l: "マージン率の具体的な数値" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ITプロパートナーズは、株式会社Hajimari（2015年2月設立）が運営するIT・Web人材向けのフリーランス案件紹介サービスで、公式サイトでは「週2日から働ける」を選ばれる理由の1つに挙げています。
            公式の案件検索には{CHECKED}時点で{TOTAL.toLocaleString("ja-JP")}件が掲載され、<strong>稼働日数を週3日以下に絞り込むと{WEEK3.toLocaleString("ja-JP")}件（{pct(WEEK3, TOTAL)}）、フルリモート・基本リモートの案件は{REMOTE.toLocaleString("ja-JP")}件（{pct(REMOTE, TOTAL)}）</strong>でした。
            利用料は無料で、契約は業務委託（準委任）です。マージン率は公開されておらず、支払いサイトは運営会社の自社メディアにのみ記載があります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト・株式会社Hajimari・e-Gov・内閣官房のサイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>ITプロパートナーズの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社Hajimari（2015年2月26日設立・資本金1億円・東京都渋谷区。沿革では「株式会社Hajimari（旧 ITプロパートナーズ）設立」と記載）</td></tr>
              <tr><th className={th}>許可番号</th><td className={td}>有料職業紹介事業 13-ユ-307288／一般労働者派遣事業 派13-306091（会社概要の記載）</td></tr>
              <tr><th className={th}>契約形態</th><td className={td}>業務委託（準委任）（案件詳細の「業務形態」の表記）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（利用規約 第4条1項）</td></tr>
              <tr><th className={th}>マージン</th><td className={td}>具体的な数値は非公開</td></tr>
              <tr><th className={th}>支払いサイト</th><td className={td}>月末締めの翌20日払い（運営会社の自社メディアの比較表の記載。サービス紹介・利用規約には記載なし）</td></tr>
              <tr><th className={th}>直接契約</th><td className={td}>紹介を受けたクライアントとのサービス外での直接契約は禁止（利用規約 第6条）</td></tr>
              <tr><th className={th}>登録者数</th><td className={td}>80,000名突破（2023年11月6日の運営会社リリース）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          出典：ITプロパートナーズ公式サイト・案件検索・案件詳細・利用規約・自社メディア、株式会社Hajimari 会社概要、PR TIMES（{CHECKED}確認）。許可番号は運営会社の会社概要の記載で、厚生労働省の人材サービス総合サイトでの照合はしていません。
        </p>

        <h2>週2〜3日の案件とリモート案件の件数</h2>
        <p>
          公式の案件検索で、稼働日数とリモートの条件ごとに絞り込んだ件数は次のとおりです（{CHECKED}取得）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">検索条件</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">総件数に占める割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {[
                { k: "すべての案件", v: TOTAL },
                ...WEEK.map((x) => ({ k: `稼働日数 ${x.k}`, v: x.v })),
                { k: "稼働日数 週1〜3日（まとめて指定）", v: WEEK3 },
                { k: "フルリモート（自社オフィス利用可能を含む）", v: FULL_REMOTE },
                { k: "フルリモート＋基本リモート一部出社", v: REMOTE },
              ].map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v.toLocaleString("ja-JP")}件</td>
                  <td className="p-3 text-right whitespace-nowrap">{pct(x.v, TOTAL)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※ITプロパートナーズ 案件検索の「N件中」の表示（{CHECKED}取得）。1つの案件に複数の稼働日数が設定されている場合があるため、週1日・週2日・週3日の件数の合計は、まとめて指定した件数と一致しません。掲載案件に募集を終了したものが含まれるかは、一覧の表示からは分かりません。
        </p>
        <p className="mb-10">
          週3日以下の案件は総件数の{pct(WEEK3, TOTAL)}で、案件の多くは週4日以上の稼働を前提としています。一方、リモートの条件ではフルリモートだけで{pct(FULL_REMOTE, TOTAL)}、基本リモートを含めると{pct(REMOTE, TOTAL)}を占めます。
          副業や独立直後で稼働日数を抑えたい場合は、検索条件で稼働日数を指定し、件数が限られることを前提に探すことをおすすめします。
          運営会社の自社メディアには「約7,800件のうち半分以上が週2～3日」という記載もありますが、当サイトが確認した時点の検索結果とは件数・割合とも一致しませんでした。
        </p>

        <h2>契約前に確認したい3つの点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "支払期日は契約書で確認する", d: "支払いサイトの記載は運営会社の自社メディアの比較表のみで、サービス紹介・利用規約には見当たりませんでした。フリーランス・事業者間取引適正化等法 第4条では、報酬の支払期日は給付を受領した日から60日以内のできる限り短い期間内に定めることとされています。" },
            { t: "直接契約への切り替えはできない", d: "利用規約 第6条で、紹介を受けたクライアントとサービス外で直接契約することが禁止されています。長期の参画を考える場合は、契約更新や単価改定の手続きも含めて確認しておく必要があります。" },
            { t: "週2〜3日の案件は全体の一部", d: `週3日以下で絞り込める案件は${WEEK3.toLocaleString("ja-JP")}件（${pct(WEEK3, TOTAL)}）です。公式サイトの「週2日から働ける」は稼働日数の下限を示す表現で、多くの案件が週2〜3日という意味ではない点にご注意ください。` },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>仲介事業者を使うフリーランスのトラブルの傾向（内閣官房の調査）</h2>
        <p>
          ITプロパートナーズ固有の調査ではありませんが、内閣官房「フリーランス実態調査結果」（令和2年5月・フリーランス7,478人が回答）で、仲介事業者の利用とトラブルの状況が公表されています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right">割合</th>
                <th className="p-3 text-right rounded-tr-lg">回答者数</th>
              </tr>
            </thead>
            <tbody>
              {CAS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v}</td>
                  <td className="p-3 text-right whitespace-nowrap">n={x.n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※内閣官房 日本経済再生総合事務局「フリーランス実態調査結果」（令和2年5月）資料のスライド22〜24（調査期間 2020年2月10日〜3月6日）。
        </p>
        <p className="mb-10">
          仲介事業者とのトラブルでは、一方的な条件変更と、事前に明示されていない手数料の徴収が上位でした。
          2024年11月1日に施行されたフリーランス・事業者間取引適正化等法では、発注事業者に取引条件の書面等による明示（第3条）や、継続的な業務委託を解除する場合の30日前までの予告（第16条）などが義務づけられています。
          単価・稼働日数・支払期日・契約期間は、書面で確認しておくことをおすすめします。
        </p>

        <h2>ITプロパートナーズが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>IT・Web領域の実務経験があり、業務委託の案件を探している方</li>
              <li>リモート中心の案件で探したい方</li>
              <li>週3日以下の案件も選択肢に入れて探したい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>案件数の多さを重視する方 →<Link href="/review/levtech-freelance/" className="text-teal underline">レバテックフリーランス</Link></li>
              <li>フリーランスのエージェントを比較したい方 →<Link href="/knowledge/freelance-agent/" className="text-teal underline">ITフリーランスエージェントの比較</Link></li>
              <li>フリーランスになるかどうかを迷っている方 →<Link href="/knowledge/freelance-engineer-yametoke/" className="text-teal underline">フリーランスエンジニアはやめとけと言われる理由</Link></li>
            </ul>
          </div>
        </div>

        <h2>ITプロパートナーズ よくある質問</h2>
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
          ITプロパートナーズは、{CHECKED}時点で{TOTAL.toLocaleString("ja-JP")}件の案件を掲載し、その{pct(REMOTE, TOTAL)}がフルリモート・基本リモートのフリーランス案件紹介サービスです。
          週3日以下の案件は{WEEK3.toLocaleString("ja-JP")}件で、全体に占める割合は{pct(WEEK3, TOTAL)}です。利用料は無料ですが、マージン率は非公開で、支払いサイトもサービス紹介・利用規約には記載がないため、案件ごとに契約書で条件を確認したうえで判断することをおすすめします。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/freelance-agent/" className={link}>ITフリーランスエージェントの比較</Link></li>
          <li><Link href="/review/levtech-freelance/" className={link}>レバテックフリーランスの評判</Link></li>
          <li><Link href="/knowledge/freelance-engineer-yametoke/" className={link}>フリーランスエンジニアはやめとけと言われる理由</Link></li>
          <li><Link href="/review/eba-freelance/" className={link}>EBAフリーランスの評判</Link></li>
          <li><Link href="/review/hupro/" className={link}>ヒュープロの評判</Link></li>
          <li><Link href="/type/freelance/" className={link}>フリーランスから正社員への転職エージェント</Link></li>
          <li><Link href="/knowledge/career-consultant-yakunitatanai/" className={link}>キャリアコンサルタントは役に立たない？（公的統計で確認）</Link></li>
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
