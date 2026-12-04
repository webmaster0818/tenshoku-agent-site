import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "株式会社YZ（イズ）はどんな会社？事業内容・働き方・採用状況を公式サイトと法人番号で確認【2026年12月】",
  description:
    "株式会社YZ（イズ）の会社概要・事業内容・働き方を、公式サイト・国税庁の法人番号公表サイト・会社自身の採用ページで確認しました。小規模事業者向けビジネスマッチング「mycsess」を運営し、スーパーフレックスと全国からのリモート勤務を導入しています。2026年12月4日時点で公開中の求人はありません。",
  alternates: { canonical: "/company/yz/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "株式会社YZ（イズ）はどんな会社？事業内容・働き方を公式情報で確認【2026年12月】",
    description: "会社概要・事業内容・働き方の制度・採用状況を、公式サイトと法人番号公表サイトで整理しています。",
  },
};

const CHECKED = "2026年12月4日";
const link = "text-teal font-bold hover:underline";
const ext = "text-teal hover:underline";
const HP = "https://yz-com.jp/";
const NTA = "https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=9010001184824";
const WANTEDLY = "https://www.wantedly.com/companies/company_2585616";
const ENGAGE = "https://en-gage.net/yz-com_jobs/";

// 公式サイト 沿革・公式リリースに掲載された導入企業数（時点つき）
const HISTORY = [
  { d: "2017年7月", e: "代表個人のコンサル事業からスタートし、株式会社YZを設立（中小企業向けコンサルティング事業）" },
  { d: "2021年3月", e: "シードラウンドの資金調達・本格始動" },
  { d: "2022年3月", e: "導入企業100社突破" },
  { d: "2022年4月", e: "累計130社を超える企業を支援（2022年6月の資金調達リリース）" },
  { d: "2022年5〜6月", e: "プレシリーズAラウンドで総額1億円を調達（第三者割当増資）" },
  { d: "2024年4月", e: "導入企業500社突破" },
  { d: "2024年6月末", e: "mycsessの導入が累計900社を超える（2024年8月 株式会社kubellとの資本業務提携リリース）" },
];

const faq = [
  {
    q: "株式会社YZは何をしている会社ですか？",
    a: "公式サイトの会社概要では、事業内容を「小規模事業者向けAIが受注につながる質の高い商談を生み出すビジネスマッチングプラットフォーム『mycsess（ミクセス）』の開発・運営」と「営業代行（タレントソリューション）事業」としています。社名の読みは「イズ」です。",
  },
  {
    q: "株式会社YZの所在地はどこですか？",
    a: "公式サイトでは本社を東京都千代田区神田錦町2-2-1 WeWork KANDA SQUAREとしています。国税庁の法人番号公表サイトに登録された本店所在地は東京都中央区築地で、登記上の本店と事業所の所在地が異なります。",
  },
  {
    q: "株式会社YZはリモートワークができますか？",
    a: "会社のWantedlyページに「メンバーの中には九州や関西、東北や北信越など場所に囚われずに働いている人がほとんどです。時間もスーパーフレックス制度を導入しているので、縛られることはありません」と記載されています。公式サイトでも、雇用形態によらずオンラインを活用して全国の人材と協働していると説明されています。",
  },
  {
    q: "株式会社YZの求人は出ていますか？給与はいくらですか？",
    a: `${CHECKED}時点で、会社の採用ページ（engage）とWantedlyに公開中の募集はありませんでした。給与・休日・福利厚生を記載した募集要項も確認できなかったため、当サイトでは掲載していません。非上場のため、有価証券報告書による平均年収の開示もありません。`,
  },
  {
    q: "同じ「株式会社ＹＺ」という名前の会社はほかにもありますか？",
    a: "国税庁の法人番号公表サイトには、同じ商号の会社がほかにも登録されています（読みが「ワイジー」の会社など）。このページで扱っているのは、法人番号9010001184824・読み「イズ」・2017年7月設立の会社です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "株式会社YZ 公式サイト（会社概要・沿革・事業内容・メンバー紹介）", url: HP },
  { label: "国税庁 法人番号公表サイト（法人番号 9010001184824）", url: NTA },
  { label: "株式会社YZ Wantedly 会社ページ（働き方）", url: WANTEDLY },
  { label: "株式会社YZ 採用ページ（engage）", url: ENGAGE },
  { label: "株式会社YZ リリース：株式会社kubellとの資本業務提携（2024年8月20日）", url: "https://yz-com.jp/release/1586/" },
  { label: "PR TIMES 株式会社YZ プレシリーズAラウンドで総額1億円の資金調達（2022年6月6日）", url: "https://prtimes.jp/main/html/rd/p/000000009.000064600.html" },
  { label: "mycsess 公式サイト（導入企業数・料金プラン）", url: "https://mycsess.com/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別 転職ガイド", href: "/company/" }, { name: "株式会社YZ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            株式会社YZ（イズ）はどんな会社？事業内容・働き方・採用状況を公式サイトと法人番号で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2017年7月", l: "設立（本格始動は2021年3月）" },
              { v: "mycsess", l: "小規模事業者向けビジネスマッチング" },
              { v: "スーパーフレックス", l: "時間の制度（会社のWantedlyページ）" },
              { v: "0件", l: `公開中の求人（${CHECKED}）` },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            株式会社YZ（イズ）は、<strong>小規模事業者向けのビジネスマッチングプラットフォーム「mycsess（ミクセス）」の開発・運営と営業代行を行う、2017年設立の非上場企業</strong>です。
            働き方はスーパーフレックス制度と、九州・関西・東北などからのリモート勤務が中心で、社員・アルバイト・業務委託が同じ評価制度で働いていると公式に説明されています。
            一方、{CHECKED}時点で会社の採用ページに公開中の募集はなく、給与・休日などの募集要項は確認できませんでした。
          </p>
          <p className="text-xs text-text-muted mt-3">
            出典：<a href={HP} target="_blank" rel="noopener noreferrer" className={ext}>株式会社YZ 公式サイト</a>・<a href={NTA} target="_blank" rel="noopener noreferrer" className={ext}>国税庁 法人番号公表サイト</a>・<a href={WANTEDLY} target="_blank" rel="noopener noreferrer" className={ext}>Wantedly 会社ページ</a>（いずれも{CHECKED}確認）。当サイトでは口コミサイトの評価や出典のない体験談は掲載していません。
          </p>
        </div>

        <h2>株式会社YZの会社概要</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "商号", value: "株式会社YZ（イズ）／法人番号 9010001184824（法人番号指定 平成29年7月12日）" },
                { label: "代表者", value: "代表取締役 安田裕介" },
                { label: "設立", value: "2017年7月6日（本格始動は2021年3月）" },
                { label: "資本金", value: "83,757,820円（資本準備金含む・公式サイトの記載）" },
                { label: "本社", value: "東京都千代田区神田錦町2-2-1 WeWork KANDA SQUARE（公式サイト）。法人番号公表サイトの本店所在地は東京都中央区築地" },
                { label: "事業内容", value: "小規模事業者向けビジネスマッチングプラットフォーム「mycsess（ミクセス）」の開発・運営／営業代行（タレントソリューション）事業" },
                { label: "上場", value: "非上場（有価証券報告書の提出なし）" },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy w-1/3">{row.label}</th>
                  <td className="py-3 px-4 text-text-secondary">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※公式サイトの会社概要と国税庁の法人番号公表サイトから転記（{CHECKED}確認）。資本金は資料によって値が異なるため、公式サイトの会社概要の記載を掲載しています。従業員数は公式サイトに記載がありません。
        </p>
        <p className="mb-10">
          mycsessの公式サイトでは、料金（税込）を月額5.5万円・16.5万円・33万円の3プランとし、導入企業を「717社以上」と表示しています。
          2024年8月のリリースでは「累計900社（2024年6月末時点）を超える」と記載されており、数値の時点と数え方が資料によって異なります。
        </p>

        <h2>沿革と資金調達</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">時期</th>
                <th className="p-3 text-left rounded-tr-lg">出来事</th>
              </tr>
            </thead>
            <tbody>
              {HISTORY.map((x) => (
                <tr key={x.d} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.d}</td>
                  <td className="p-3">{x.e}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※公式サイトの沿革、2022年6月6日・2024年8月20日の会社のリリースから転記（{CHECKED}確認）。2022年6月のリリースでは、引受先はサイバーエージェント・キャピタル、レオス・キャピタルパートナーズ、三菱UFJキャピタル、コムレイズ・インキュベートとされています。
        </p>

        <h2>働き方の制度（会社自身の発信から）</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "スーパーフレックス制度", d: "会社のWantedlyページに「時間もスーパーフレックス制度を導入しているので、縛られることはありません」と記載されています。" },
            { t: "全国からのリモート勤務", d: "同ページに「メンバーの中には九州や関西、東北や北信越など場所に囚われずに働いている人がほとんどです」と記載されています。東京の拠点はWeWork KANDA SQUAREです。" },
            { t: "雇用形態によらない評価制度", d: "公式サイトでは「社員、アルバイト、外部委託人材が同じ評価制度の中で、フラットな関係で働きながら、成果を生み出しています」と説明されています。" },
            { t: "新卒入社の社員がリーダーを担当", d: "公式サイトのメンバー紹介には「新卒2期生」などの記載があり、新卒入社の社員がチームリーダーを務めていることが紹介されています。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          制度の詳細（コアタイムの有無・リモート勤務の条件・評価の基準など）は、公開されている情報からは確認できません。応募を検討する場合は、選考の中で具体的な運用を確認することをおすすめします。
        </p>

        <h2>採用状況（{CHECKED}時点）</h2>
        <p>
          会社の採用ページ（<a href={ENGAGE} target="_blank" rel="noopener noreferrer" className={ext}>engage</a>）とWantedlyのいずれにも、{CHECKED}時点で公開中の募集はありませんでした。
          過去にはカスタマーサクセス・コーポレート部門・新卒（25卒）の募集が会社のWantedly記事で紹介されていましたが、現在は終了しています。
          給与・休日・福利厚生などの募集要項が確認できないため、当サイトでは年収の目安を掲載していません。
        </p>
        <p className="mb-10">
          小規模事業者向けのSaaSや営業支援の会社に転職したい場合は、同じ領域の求人を扱う転職エージェントで、募集の有無と条件を確認する方法があります。
          エージェントの特徴は<Link href="/review/" className={link}>転職エージェントの評判一覧</Link>、IT業界の営業職の求人は<Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link>にまとめています。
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
          <li><Link href="/company/" className={link}>企業別 転職ガイド一覧</Link></li>
          <li><Link href="/review/" className={link}>転職エージェントの評判一覧</Link></li>
          <li><Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link></li>
          <li><Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link></li>
          <li><Link href="/review/levtech-freelance/" className={link}>レバテックフリーランスの評判（業務委託で働く場合）</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
