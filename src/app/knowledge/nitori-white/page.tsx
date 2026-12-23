import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nitori-white/" },
  title: "ニトリはホワイト企業？残業は月7.2時間・有休取得率71.5%を小売・卸の大企業と比較【厚労省データ・公式で確認】",
  description:
    "ニトリの正社員の残業は月7.2時間、有給休暇取得率は71.5%です。厚生労働省のデータベースで従業員5,001人以上の小売・卸売業と比べた順位と、年間休日120日、シフト制・転勤・勤続年数など確認しておきたい点をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ニトリはホワイト企業？残業・有休・育休を小売・卸の大企業と比較",
    description: "残業時間・有給休暇・育児休業を従業員5,001人以上の小売・卸売業と比べ、休日・転勤・勤続年数もあわせて掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const faq = [
  {
    q: "ニトリの残業時間はどのくらいですか？",
    a: "正社員の平均で月7.2時間です（厚生労働省「女性の活躍推進企業データベース」・2026年3月時点）。従業員5,001人以上の小売・卸売業74社の中央値は13.8時間で、短い順に15位でした（当サイト集計）。",
  },
  {
    q: "ニトリの年間休日は何日ですか？",
    a: "新卒採用の総合職の募集要項では120日です。3か月単位の変形労働時間制によるシフト制で、夏季11日・冬季9日のリフレッシュ休暇があります。",
  },
  {
    q: "ニトリの離職率は公表されていますか？",
    a: "2026年3月期の有価証券報告書と新卒採用サイトでは、離職率の記載を確認できませんでした。平均勤続年数は㈱ニトリで7.8年です。",
  },
  {
    q: "パート社員も有給休暇を取れますか？",
    a: "同じデータベースに登録されたパート社員の有給休暇取得率は98.7%で、正社員の71.5%を上回っています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（従業員5,001人以上）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
  { label: "ニトリ 新卒採用 募集要項・選考フロー", url: "https://www.nitori.co.jp/recruit/newgraduate/recruitinfo/" },
  { label: "ニトリ 新卒採用 よくある質問", url: "https://www.nitori.co.jp/recruit/newgraduate/recruitinfo/faq.html" },
  { label: "ニトリ 数字＆キーワードで知るニトリ", url: "https://www.nitori.co.jp/recruit/newgraduate/about/data.html" },
  { label: "ニトリホールディングス 有価証券報告書（2026年3月期・S100YIMF）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YIMF.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ニトリの残業時間・休日" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ニトリはホワイト企業？残業は月7.2時間・有休取得率71.5%を小売・卸の大企業と比較【厚労省データ・公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">7.2時間</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">正社員の月平均残業時間（74社中15位）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">71.5%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">正社員の有給休暇取得率（44社中8位）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">120日</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">年間休日（新卒 総合職の募集要項）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">7.8年</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">㈱ニトリの平均勤続年数</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">「ホワイト企業」に法律上の定義はないため、公表されている数値で確認します。ニトリの正社員の<strong>残業は月7.2時間、有給休暇の取得率は71.5%</strong>で、従業員5,001人以上の小売・卸売業の中央値（13.8時間・60.1%）と比べて良い水準です。一方、<strong>シフト制で、転居を伴う転勤があり</strong>、平均勤続年数は7.8年です。労働時間の短さを重視する人には合いやすく、土日休みや勤務地の固定を重視する人は制度の確認が必要です。</p>
          <p className="text-xs text-text-muted mt-3">比較は厚生労働省「女性の活躍推進企業データベース」の2026年12月22日時点のデータを当サイトで集計したものです。ニトリの登録値は2026年3月時点のものです。</p>
        </div>

        <h2>残業・有休・育休を小売・卸売業の大企業と比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">項目</th>
                <th className="p-3 text-right">ニトリ</th>
                <th className="p-3 text-right">比較対象の中央値</th>
                <th className="p-3 text-left">順位</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員の月平均残業時間</td><td className="p-3 text-right whitespace-nowrap">7.2時間</td><td className="p-3 text-right whitespace-nowrap">13.8時間</td><td className="p-3 text-text-secondary">74社中15位（短い順・同率あり）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員の有給休暇取得率</td><td className="p-3 text-right whitespace-nowrap">71.5%</td><td className="p-3 text-right whitespace-nowrap">60.1%</td><td className="p-3 text-text-secondary">44社中8位</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">男性の育児休業取得率（正社員）</td><td className="p-3 text-right whitespace-nowrap">82.4%</td><td className="p-3 text-right whitespace-nowrap">72.9%</td><td className="p-3 text-text-secondary">68社中24位</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">管理職に占める女性の割合</td><td className="p-3 text-right whitespace-nowrap">21.7%</td><td className="p-3 text-right whitespace-nowrap">12.1%</td><td className="p-3 text-text-secondary">122社中27位</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※従業員5,001人以上の「卸売業、小売業」のうち、集計時点が2025年または2026年で、各項目を同じ区分（残業は「対象正社員」、有給休暇と育児休業は「正社員」）で登録している会社を当サイトで集計。項目ごとに登録している会社が異なります。女性管理職の割合は、ニトリが独自の定義によると注記しています。</p>
        <p className="mb-10">残業時間の74社のうち、月10時間未満は23社、月20時間以上は11社でした。ニトリは月10時間未満の会社に入ります。同じデータベースには、月30時間を超えるペースで残業をしている場合に上司と本人へ警告メールを送ること、残業に上司の事前承認を必要とすること、本部を19時に消灯することが取組内容として登録されています。</p>
        <p className="mb-10">有給休暇の取得率は、新卒採用サイトの「数字で知るニトリ」では67.8%と掲載されており、データベースの71.5%とは異なります。集計の対象や時期が違う可能性がありますが、理由は公表資料では確認できませんでした。いずれの値も、比較した44社の中央値を上回っています。</p>
        <h2>休日と勤務形態</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">項目</th>
                <th className="p-3 text-left">内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年間休日</td><td className="p-3 text-text-secondary">120日</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">勤務時間</td><td className="p-3 text-text-secondary">シフト制（3か月単位の変形労働時間制）・実働8時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">長期休暇</td><td className="p-3 text-text-secondary">リフレッシュ休暇（夏季11日・冬季9日）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">有給休暇</td><td className="p-3 text-text-secondary">半日単位の取得が可能。ファミリーデー休暇などの特別休暇あり</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">育児との両立</td><td className="p-3 text-text-secondary">短時間勤務は子どもが小学校6年生の終期まで</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">初任給</td><td className="p-3 text-text-secondary">大学卒30.5万円・大学院卒32万円（独身者の地域手当を含む）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ニトリ 新卒採用 募集要項（総合職）・よくある質問。初任給と休日は新卒の総合職の条件です。</p>
        <p className="mb-10">年間休日120日は、週休2日と祝日をおおむね休める日数です（<Link href="/knowledge/annual-holidays-120/" className={link}>年間休日120日の内訳</Link>）。ただし店舗はシフト制のため、休日が土日祝日に固定されるわけではありません。リフレッシュ休暇は、夏は最長11日、冬は最長9日連続で取得できると案内されています。</p>
        <h2>入社前に確認しておきたい点</h2>
        <div className="space-y-4 mb-10">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">転居を伴う転勤がある</h3>
            <p className="text-sm text-text-secondary leading-relaxed">新卒の総合職は、店舗・物流・本部などの部署を異動しながら経験を積む「配転教育」が前提です。2023年3月に、勤務地域を限定して転居なく働ける「マイエリア制度」が導入されています。利用できる条件は選考時に確認してください。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">平均勤続年数は7.8年</h3>
            <p className="text-sm text-text-secondary leading-relaxed">有価証券報告書では、㈱ニトリの平均年齢は32.1歳、平均勤続年数は7.8年です。若い社員が多い会社のため、勤続年数だけで定着の良し悪しは判断できません。離職率は、有価証券報告書と新卒採用サイトでは確認できませんでした。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">男女の賃金差</h3>
            <p className="text-sm text-text-secondary leading-relaxed">正規雇用の女性の賃金は、男性の77.3%です。ニトリは、無期転換した従業員や短時間勤務を選んだ従業員が正規雇用に含まれることを注釈で説明しています。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">年収は598万円</h3>
            <p className="text-sm text-text-secondary leading-relaxed">㈱ニトリの平均年間給与は約598万円（2026年3月期）で、前期から0.4%減少しています。持株会社とは水準が異なるため、応募先の会社を確認してください。</p>
          </div>
        </div>
        <h2>ホワイト企業に関する認定</h2>
        <p className="mb-4">有価証券報告書には、2018年から「ホワイト企業認定」を取得し、2021年からは最高位のプラチナに認定されていること、2025年度にホワイト企業アワードの学生審査部門を受賞したことが記載されています。この認定は民間の制度で、国による認定ではありません。</p>
        <p className="mb-10">国の制度では、子育て支援に取り組む企業を対象とした「くるみん認定」を受けています。認定は判断材料の1つですが、配属先によって働き方は異なるため、選考では希望する部署の残業時間やシフトの組み方を質問することをおすすめします。年収の詳細は<Link href="/company/nitori/" className={link}>ニトリの平均年収</Link>に掲載しています。</p>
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
          <li><Link href="/company/nitori/" className={link}>ニトリの平均年収</Link></li>
          <li><Link href="/knowledge/annual-holidays-120/" className={link}>年間休日120日の内訳</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link></li>
          <li><Link href="/knowledge/josei-hatarakiyasui-ranking/" className={link}>女性が働きやすい企業ランキング</Link></li>
          <li><Link href="/company/supermarket-salary/" className={link}>スーパーの年収ランキング</Link></li>
          <li><Link href="/knowledge/ajinomoto-white/" className={link}>味の素の残業時間・有休・離職率</Link></li>
          <li><Link href="/company/muji/" className={link}>良品計画への転職ガイド</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも2026年12月22日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
