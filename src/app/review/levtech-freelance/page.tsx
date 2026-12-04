import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "レバテックフリーランスの評判は？案件数12.1万件・リモート可6.7万件・15日サイトを公式サイトで確認【2026年12月】",
  description:
    "レバテックフリーランスの評判で話題になる案件数・単価・マージン・支払いサイト・リモート案件を、公式サイトの表示と注記で確認しました。案件一覧の掲載は121,426件、在宅・リモート可は67,105件（2026年12月4日）。内閣官房の調査による仲介事業者とのトラブルの傾向も掲載しています。",
  alternates: { canonical: "/review/levtech-freelance/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "レバテックフリーランスの評判は？案件数・リモート・支払いサイトを公式で確認【2026年12月】",
    description: "公式サイトの表示と注記、運営会社の許可情報、内閣官房のフリーランス実態調査にもとづく注意点をまとめています。",
  },
};

const CHECKED = "2026年12月4日";
const link = "text-teal font-bold hover:underline";

// 案件一覧（freelance.levtech.jp/project/search/）と在宅・リモート可の一覧の総件数（2026年12月4日取得）
const TOTAL = 121426;
const REMOTE = 67105;
// 同 都道府県別の掲載件数（2026年12月4日取得・上位5都府県）
const PREF = [
  { k: "東京都", v: 78883 },
  { k: "大阪府", v: 15162 },
  { k: "愛知県", v: 7808 },
  { k: "福岡県", v: 6907 },
  { k: "神奈川県", v: 4366 },
];
// 内閣官房「フリーランス実態調査結果」（令和2年5月）
const CAS = [
  { k: "仕事の獲得手段として仲介事業者を活用している", v: "21.5%", n: "7,478", p: "22" },
  { k: "仲介事業者の利用者のうち、直近1年間で利用したのが1社のみ", v: "46.8%", n: "1,611", p: "22" },
  { k: "仲介事業者の利用者のうち、仲介事業者とのトラブルを経験したことがある", v: "20.9%", n: "1,611", p: "23" },
  { k: "トラブルの内容：一方的に条件を変更された", v: "53.0%", n: "336", p: "24" },
  { k: "トラブルの内容：事前に明示されていない仲介手数料を徴収された・提示額と異なった", v: "29.5%", n: "336", p: "24" },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

const faqData = [
  {
    q: "レバテックフリーランスの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、公式の案件一覧には2026年12月4日時点で121,426件が掲載され、そのうち在宅・リモート可は67,105件でした。一方で、マージン率の具体的な数値は公開されておらず、表示されている単価が必ずしも支払額にならない場合があるとヘルプに記載されています。",
  },
  {
    q: "レバテックフリーランスの利用に料金はかかりますか？",
    a: "公式ヘルプに「利用料金は一切かかりません」と記載されています。案件情報の閲覧、登録、担当者からの案件提案、参画までのサービスが無料です。登録後は5営業日以内に担当者から連絡があるとされています。",
  },
  {
    q: "レバテックフリーランスのマージンは何％ですか？",
    a: "具体的な数値は公開されていません。公式の解説記事では「一定のマージン（仲介手数料）が発生いたします」と説明されています。なお、厚生労働省の人材サービス総合サイトに掲載されている運営会社の手数料実績率は正社員の職業紹介の数値で、フリーランス案件のマージン率ではありません。",
  },
  {
    q: "報酬はいつ支払われますか？",
    a: "案件詳細ページでは「基本、月末締め翌月15日払いの15日サイトをとっています」と記載されています（業務委託契約のみに適用・参画する現場により変動する場合あり）。",
  },
  {
    q: "平均年収881万円は誰でも目安になりますか？",
    a: "公式トップページの平均年収881万円は「2023年5月実績（首都圏案件に参画したWeb・アプリケーションエンジニア、週5稼働の場合）」という注記つきの数値です。地域・職種・稼働日数が異なる場合の目安にはなりません。",
  },
  {
    q: "地方在住でも利用できますか？",
    a: `案件一覧では都道府県別の件数が表示され、${CHECKED}時点で東京都${PREF[0].v.toLocaleString("ja-JP")}件に対し、福岡県は${PREF[3].v.toLocaleString("ja-JP")}件でした。在宅・リモート可の案件も${REMOTE.toLocaleString("ja-JP")}件掲載されており、居住地に関係なく応募できる案件があります。`,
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
  { label: "レバテックフリーランス 公式サイト（案件数・平均年収・参画率の表示と注記）", url: "https://freelance.levtech.jp/" },
  { label: "レバテックフリーランス 案件一覧（総件数・都道府県別件数）", url: "https://freelance.levtech.jp/project/search/" },
  { label: "レバテックフリーランス 在宅・リモート可の案件一覧", url: "https://freelance.levtech.jp/project/remote/" },
  { label: "レバテックフリーランス 案件詳細の例（契約形態・精算基準時間・支払いサイト）", url: "https://freelance.levtech.jp/project/detail/725309/" },
  { label: "レバテックフリーランス ヘルプ（利用料金・運営会社・単価の扱い）", url: "https://freelance.levtech.jp/help/" },
  { label: "レバテックフリーランス サービス紹介", url: "https://freelance.levtech.jp/service/" },
  { label: "レバテックフリーランス 公式記事（評判・マージンの説明）", url: "https://freelance.levtech.jp/guide/detail/121900/" },
  { label: "レバテックフリーランス 公式記事（福利厚生プログラム レバテックケア）", url: "https://freelance.levtech.jp/guide/detail/121896/" },
  { label: "レバテック株式会社 会社概要（許可番号・設立・株主）", url: "https://levtech.co.jp/aboutus/company/" },
  { label: "厚生労働省 人材サービス総合サイト（許可番号 13-ユ-308734 で照合）", url: "https://jinzai.hellowork.mhlw.go.jp/" },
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
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "レバテックフリーランスの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            レバテックフリーランスの評判は？案件数12.1万件・リモート可6.7万件・15日サイトを公式サイトで確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${TOTAL.toLocaleString("ja-JP")}件`, l: `案件一覧の掲載件数（${CHECKED}）` },
              { v: pct(REMOTE, TOTAL), l: "在宅・リモート可の割合（当サイト計算）" },
              { v: "15日", l: "支払いサイト（月末締め翌月15日払い・基本）" },
              { v: "非公開", l: "マージン率の具体的な数値" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            レバテックフリーランスは、レバテック株式会社（レバレジーズ株式会社の子会社）が運営するITエンジニア・クリエイター向けのフリーランス案件紹介サービスです。
            公式の案件一覧には{CHECKED}時点で<strong>{TOTAL.toLocaleString("ja-JP")}件が掲載され、そのうち在宅・リモート可は{REMOTE.toLocaleString("ja-JP")}件（{pct(REMOTE, TOTAL)}）</strong>でした。
            報酬は基本的に月末締め翌月15日払いで、利用料は無料です。一方、マージン率の数値は公開されておらず、トップページの平均年収881万円は首都圏・週5稼働のWeb・アプリケーションエンジニアに限った2023年5月の実績です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト・レバテック株式会社・厚生労働省・内閣官房のサイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>レバテックフリーランスの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>レバテック株式会社（2017年8月1日設立・資本金6,000万円・東京都渋谷区・株主 レバレジーズ株式会社）</td></tr>
              <tr><th className={th}>許可番号</th><td className={td}>有料職業紹介事業 13-ユ-308734（厚生労働省 人材サービス総合サイトで照合）／労働者派遣事業 派13-308125（会社概要の記載）</td></tr>
              <tr><th className={th}>契約形態</th><td className={td}>業務委託（案件詳細の表記）。案件ごとに精算基準時間（例：140時間〜180時間）が設定され、作業時間に応じて委託料が増減します</td></tr>
              <tr><th className={th}>支払いサイト</th><td className={td}>基本、月末締め翌月15日払い（業務委託契約のみ・参画する現場により変動する場合あり）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（閲覧・登録・案件提案・参画まで）</td></tr>
              <tr><th className={th}>単価の表示</th><td className={td}>税込の金額。「弊社からお渡しする金額です。ただし、必ずしも表示されている金額とならない場合がございます」（ヘルプ）</td></tr>
              <tr><th className={th}>マージン</th><td className={td}>具体的な数値は非公開。「一定のマージン（仲介手数料）が発生いたします」（公式記事）</td></tr>
              <tr><th className={th}>福利厚生</th><td className={td}>参画者向けの福利厚生プログラム「レバテックケア」（任意加入・単独利用は不可・詳細は参画後に案内）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          出典：レバテックフリーランス公式サイト・ヘルプ・案件詳細・公式記事、レバテック株式会社 会社概要、厚生労働省 人材サービス総合サイト（{CHECKED}確認）。
        </p>

        <h2>案件数とリモート案件・地域別の件数</h2>
        <p>
          公式トップページでは「案件数 110,000件以上」（2026年3月時点の掲載案件数）と表示されています。{CHECKED}に案件一覧で確認した総件数は{TOTAL.toLocaleString("ja-JP")}件で、在宅・リモート可の一覧は{REMOTE.toLocaleString("ja-JP")}件でした。
          都道府県別の掲載件数の上位は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">都府県</th>
                <th className="p-3 text-right">掲載件数</th>
                <th className="p-3 text-right rounded-tr-lg">総件数に占める割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {PREF.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v.toLocaleString("ja-JP")}件</td>
                  <td className="p-3 text-right">{pct(x.v, TOTAL)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※レバテックフリーランス 案件一覧の都道府県別の件数（{CHECKED}取得）。1つの案件が複数の条件に該当する場合があるため、割合の合計は100%になりません。
        </p>
        <p className="mb-10">
          掲載案件の約65%が東京都で、首都圏に案件が集中しています。地方在住の場合は、在宅・リモート可の案件を中心に探すことになります。
          なお、公式トップページの「リモートでの参画率 91%以上」は「2023年4月〜2024年4月（フルリモート、リモート案件に参画したWeb・アプリケーションエンジニア、週5稼働の場合）」という注記つきの数値で、全参画者に占める割合とは限りません。
        </p>

        <h2>公式の数値を見るときの注意点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "平均年収881万円は条件つきの実績", d: "「2023年5月実績（首都圏案件に参画したWeb・アプリケーションエンジニア、週5稼働の場合）」と注記されています。週3〜4日の稼働や、地方・他職種の案件では水準が異なります。" },
            { t: "案件数は時点とページで異なる", d: "トップページの「110,000件以上」は2026年3月時点、案件一覧の表示は取得時点の件数です。公式記事には「常時およそ50,000件を超える案件」という記載もあり、どの時点・範囲の数値かを確認する必要があります。" },
            { t: "表示単価と支払額が一致しない場合がある", d: "ヘルプでは、単価は税込で、必ずしも表示されている金額とならない場合があると説明されています。精算基準時間の幅を外れると委託料が増減するため、契約前に精算条件を確認することが重要です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>仲介事業者を使うフリーランスのトラブルの傾向（内閣官房の調査）</h2>
        <p>
          レバテックフリーランス固有の調査ではありませんが、内閣官房「フリーランス実態調査結果」（令和2年5月・フリーランス7,478人が回答）で、仲介事業者の利用とトラブルの状況が公表されています。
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
          レバテックフリーランスを含むエージェントを利用する場合は、単価・精算基準時間・支払日・契約期間を書面で確認し、条件変更の連絡があったときに記録を残しておくことが有効です。
          2024年11月1日に施行されたフリーランス・事業者間取引適正化等法では、発注事業者に取引条件の明示や、給付を受けた日から60日以内の報酬支払いなどが義務づけられています。
        </p>

        <h2>レバテックフリーランスが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>IT・Web領域の実務経験があり、業務委託の案件を探している方</li>
              <li>首都圏の案件、またはリモート可の案件で探したい方</li>
              <li>報酬の支払いサイトが短い（15日）ことを重視する方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>正社員としての転職を考えている方 →<Link href="/review/levtech/" className="text-teal underline">レバテックキャリア</Link></li>
              <li>フリーランスのエージェントを比較したい方 →<Link href="/knowledge/freelance-agent/" className="text-teal underline">ITフリーランスエージェントの比較</Link></li>
              <li>フリーランスになるかどうかを迷っている方 →<Link href="/knowledge/freelance-engineer-yametoke/" className="text-teal underline">フリーランスエンジニアはやめとけと言われる理由</Link></li>
            </ul>
          </div>
        </div>

        <h2>レバテックフリーランス よくある質問</h2>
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
          レバテックフリーランスは、{CHECKED}時点で{TOTAL.toLocaleString("ja-JP")}件の案件を掲載し、その{pct(REMOTE, TOTAL)}が在宅・リモート可のフリーランス案件紹介サービスです。
          利用料は無料で、報酬は基本的に15日サイトで支払われます。マージン率は非公開で、平均年収などの数値には条件つきの注記があるため、提示された案件ごとに単価・精算条件・支払日を確認したうえで判断することをおすすめします。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/freelance-agent/" className={link}>ITフリーランスエージェントの比較</Link></li>
          <li><Link href="/knowledge/freelance-engineer-yametoke/" className={link}>フリーランスエンジニアはやめとけと言われる理由</Link></li>
          <li><Link href="/review/levtech/" className={link}>レバテックキャリアの評判</Link></li>
          <li><Link href="/review/eba-freelance/" className={link}>EBAフリーランスの評判</Link></li>
          <li><Link href="/review/security-pro/" className={link}>セキュリティプロ・フリーランスの評判</Link></li>
          <li><Link href="/type/freelance/" className={link}>フリーランスから正社員への転職エージェント</Link></li>
          <li><Link href="/company/yz/" className={link}>株式会社YZ（業務委託人材とも協働するIT企業）の会社情報</Link></li>
          <li><Link href="/knowledge/bengoshi-agent/" className={link}>弁護士の転職エージェント（職種特化型の比較）</Link></li>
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
