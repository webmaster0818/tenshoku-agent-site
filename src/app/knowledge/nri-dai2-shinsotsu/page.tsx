import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nri-dai2-shinsotsu/" },
  title: "野村総合研究所（NRI）に第二新卒で入れる？新卒採用は「卒業後3年以内」も応募可・キャリア採用187件の必須条件【公式で確認】",
  description:
    "野村総合研究所に第二新卒で応募できるかを公式の募集要項で確認しました。2028年新卒採用は卒業後3年以内の人も応募できます。キャリア採用187件を全件読み、第二新卒の記載の有無と必須の経験年数を集計しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "野村総合研究所に第二新卒で入れる？応募条件を公式で確認",
    description: "新卒採用の「卒業後3年以内」の条件と、キャリア採用187件の必須の経験年数を公式サイトで確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "野村総合研究所に第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠はありません。ただし、2028年新卒採用の募集要項には「卒業後３年以内の方もご応募が可能です」と書かれており、卒業後3年以内の人は新卒採用に応募できます。キャリア採用187件にも「第二新卒」と書かれた求人はありませんでした。" },
  { q: "働いた経験があっても新卒採用に応募できますか？", a: "募集要項には「卒業後３年以内の方もご応募が可能です」とあり、職歴や就業経験の有無についての条件は書かれていません。すでに働いている人が応募する場合は、選考の扱いを採用窓口に確認すると確実です。" },
  { q: "キャリア採用で未経験の職種に応募できますか？", a: "多くの求人は関連する実務経験を求めています。一方で、金融ITソリューションの2件は「実務経験はあるが専門性にまだ自信がない」人の応募を歓迎すると書いており、NRIセキュアテクノロジーズの一部の求人にはセキュリティ未経験から入社した社員がいると記載されています。" },
  { q: "新卒の初任給はいくらですか？", a: "2028年新卒採用の総合職の初任給（予定）は、大学卒336,500円、修士了364,500円です。いずれも全員に一律で支給される住宅手当60,000円を含みます。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "野村総合研究所 2028年新卒採用 総合職 募集要項", url: "https://working.nri.co.jp/recruit/2028/contents/recruiting/application.html" },
  { label: "野村総合研究所 2028年新卒採用サイト", url: "https://working.nri.co.jp/recruit/2028/" },
  { label: "野村総合研究所 キャリア採用 職種一覧", url: "https://progres07.jposting.net/pgnri/u/job.phtml" },
  { label: "野村総合研究所 キャリア採用 金融領域のビジネスアナリスト（職種詳細）", url: "https://progres07.jposting.net/pgnri/u/job.phtml?job_code=562" },
  { label: "野村総合研究所 キャリア採用メディア「数字で見る」", url: "https://career.nri.co.jp/numbers/" },
  { label: "野村総合研究所 キャリア採用メディア", url: "https://career.nri.co.jp/" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月25日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

const cats = [
  ["経営コンサルティング（国内・海外）", 38],
  ["NRIセキュアテクノロジーズ", 37],
  ["金融ITソリューション", 25],
  ["IT基盤サービス", 24],
  ["産業ITソリューション", 22],
  ["システムコンサルティング", 20],
  ["コーポレート", 7],
  ["福岡開発センター（地域限定）", 6],
  ["札幌開発センター（地域限定）", 5],
  ["NRIデジタル・その他", 3],
] as const;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "野村総合研究所に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">野村総合研究所（NRI）に第二新卒で入れる？新卒採用は「卒業後3年以内」も応募可・キャリア採用187件の必須条件【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">卒業後3年以内</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒採用に応募できる範囲</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">0件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">「第二新卒」と書かれたキャリア採用の求人（187件中）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">153件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">必須条件に経験年数の記載がない求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">119人</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">中途採用の実績（厚労省DB）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">野村総合研究所には第二新卒専用の採用枠はありませんが、新卒採用に第二新卒の人も応募できる可能性があります。2028年新卒採用（総合職）の募集要項は、2028年3月末までに四年制大学を卒業見込みの人などを対象としたうえで、<strong>「※卒業後３年以内の方もご応募が可能です。」</strong>と明記しています。キャリア採用の求人187件を当サイトで全件読んだところ、「第二新卒」と書かれた求人は0件で、<strong>153件は必須条件に経験年数の記載がありませんでした</strong>。</p>
          <p className="text-xs text-text-muted mt-3">野村総合研究所の新卒採用サイト・キャリア採用サイトと、厚生労働省のデータベースを2026年12月25日に確認しました。求人の数は時期によって変わります。</p>
        </div>

<h2>第二新卒の人が応募できるか</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">あなたの状況</th>
<th className="p-3 text-left min-w-[7rem]">新卒採用（2028年）</th>
<th className="p-3 text-left min-w-[7rem]">キャリア採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">四年制大学・大学院を卒業して3年以内</td><td className="p-3 text-text-secondary">応募できる（要項に「卒業後３年以内の方もご応募が可能」）</td><td className="p-3 text-text-secondary">求人ごとの必須条件を満たせば応募できる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">卒業して3年を超えている</td><td className="p-3 text-text-secondary">要項の範囲外</td><td className="p-3 text-text-secondary">同上</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2028年3月末までに卒業・修了見込み</td><td className="p-3 text-text-secondary">対象</td><td className="p-3 text-text-secondary">—</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※野村総合研究所 2028年新卒採用 総合職の募集要項とキャリア採用の職種一覧をもとにした当サイトの整理です（2026年12月25日確認）。</p>
<p className="mb-4">新卒採用の職種は、経営コンサルタント、アプリケーションエンジニア、テクニカルエンジニア、セキュリティスペシャリスト、経理スペシャリスト、法務スペシャリストの6つです。全学部・全学科が対象で、国籍は問いません。エントリーの際には希望の「キャリアフィールド」を第二希望まで選びます。</p>
<p className="mb-10">募集要項の「卒業後３年以内」には、職歴の有無についての条件が書かれていません。そのため、大学卒業後に別の会社で働いている人も、卒業から3年以内であれば新卒と同じ選考に応募できると読めます。卒業年と2028年3月の差が3年以内かどうかを、まず確認してください。</p>

<h2>キャリア採用187件の内訳と必須条件</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[10rem]">区分</th>
<th className="p-3 text-right">求人数</th>
</tr>
</thead>
<tbody>
{cats.map(([n, c]) => (
<tr key={n} className="border-b border-gray-100"><td className="p-3 font-bold text-navy">{n}</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">{c}件</td></tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※野村総合研究所 キャリア採用の職種一覧に掲載されていた187件を当サイトで全件取得し、区分ごとに数えたものです（2026年12月25日確認）。NRIセキュアテクノロジーズはグループ会社の求人です。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[10rem]">必須条件の経験年数（最も長いもの）</th>
<th className="p-3 text-right">求人数</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年数の記載なし</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">153件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">3〜4年</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">13件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">5年以上</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">21件</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※各求人の「登録資格」欄から「◯年以上」などの記載を機械的に抜き出し、最も長い年数で分類した当サイトの集計です。年数の記載がない求人にも、特定の業務経験を必須とするものが多くあります。</p>
<p className="mb-4">経験年数を数字で区切る求人は34件で、1〜2年を条件とする求人はありませんでした。多くの求人は年数ではなく、「上流工程において、要求の整理や検討を自ら担った経験」のように業務の中身で条件を示しています。社会人経験が短い人でも、求められる業務を担当したことがあれば応募の対象になります。</p>
<p className="mb-10">第二新卒の人に近い条件の求人もあります。金融ITソリューションの「金融領域のビジネスアナリスト」と「金融業界向けアカウント営業」は、現時点の習熟度よりも取り組み意欲と学習意欲を重視するとし、<strong>「実務経験はあるが専門性にまだ自信がない」</strong>人の応募を歓迎しています。NRIセキュアテクノロジーズのOffensiveSecurityコンサルタントとセキュリティエンジニアの求人には、セキュリティ未経験から参画したキャリア採用のメンバーがいると書かれています。</p>

<h2>採用の規模と働き方</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[10rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">数値</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">中途採用の実績</td><td className="p-3 text-text-secondary">119人（男性96人・女性23人）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">採用の競争倍率（総合職・直近3事業年度）</td><td className="p-3 text-text-secondary">男性17.2倍・女性13.1倍</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">従業員に占めるキャリア採用者の割合</td><td className="p-3 text-text-secondary">25.8%（2024年度）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">平均年収（NRI単体）</td><td className="p-3 text-text-secondary">1,321.7万円（2024年度）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年次有給休暇の取得率</td><td className="p-3 text-text-secondary">73.4%（厚労省DB）／69.2%（2024年度・公式）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">自己都合離職率</td><td className="p-3 text-text-secondary">3.3%（2024年度）</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」（2026年12月25日版・2026年6月時点）と、野村総合研究所のキャリア採用メディア「数字で見る」（2024年度実績）。有給休暇の取得率は集計の時期が異なるため値が一致しません。</p>
<p className="mb-10">従業員の約4人に1人がキャリア採用で入社しており、管理職に占めるキャリア入社社員の割合も24.7%です。新卒の初任給（予定）は大学卒336,500円・修士了364,500円で、いずれも一律の住宅手当60,000円を含みます。会社全体の年収と事業の内容は<Link href="/company/nri/" className={link}>野村総合研究所の企業ページ</Link>に掲載しています。ITコンサル・SIerを広く検討する場合は、<Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータ</Link>や<Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link>もあわせて確認してください。</p>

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
          <li><Link href="/company/nri/" className={link}>野村総合研究所の平均年収と転職</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/fujisoft-dai2-shinsotsu/" className={link}>富士ソフトに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/zozo-dai2-shinsotsu/" className={link}>ZOZOに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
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
