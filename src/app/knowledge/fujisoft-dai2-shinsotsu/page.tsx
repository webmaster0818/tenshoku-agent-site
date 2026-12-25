import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/fujisoft-dai2-shinsotsu/" },
  title: "富士ソフトに第二新卒で入れる？新卒採用は「卒業後3年以内・就業経験なし」が条件・キャリア採用189件の必須年数【公式で確認】",
  description:
    "富士ソフトに第二新卒で応募できるかを公式の募集要項で確認しました。新卒採用は卒業後3年以内で就業経験のない人まで対象です。キャリア採用189件を全件読み、必須の経験年数と想定年収を集計しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "富士ソフトに第二新卒で入れる？応募条件を公式で確認",
    description: "新卒採用の既卒の条件と、キャリア採用189件の必須の経験年数・想定年収を公式サイトで確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "富士ソフトに第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠はありません。キャリア採用189件を全件確認したところ、「第二新卒」「既卒」と書かれた求人は0件でした。一方で、開発経験1年以上を条件とする求人が13件あります。" },
  { q: "新卒採用に既卒で応募できますか？", a: "2028年度の新卒採用の自由応募は、2028年3月卒業予定の人に加えて、卒業後3年以内（2025年3月以降卒業）で就業経験のない人も応募できます。正社員として働いた経験がある人は、この条件に入りません。" },
  { q: "キャリア採用の想定年収はどのくらいですか？", a: "想定年収が書かれた186件のうち126件は、下限が450万円でした。全体の範囲は450万円〜951万円です。想定年収は月20時間の残業をした場合の超過勤務手当を含む金額です。" },
  { q: "富士ソフトは中途採用で何人くらい採用していますか？", a: "厚生労働省のデータベース（2025年12月時点）では、中途採用の実績は244人（男性169人・女性75人）です。採用サイトが公表するキャリア採用比率は、2023年29.4%、2024年24.4%、2025年22.8%です。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "富士ソフト 新卒採用募集要項（2028年3月卒業予定者）", url: "https://www.fsi.co.jp/recruit/recruit/info7.html" },
  { label: "富士ソフト 採用情報", url: "https://www.fsi.co.jp/recruit/" },
  { label: "富士ソフト 働く環境（キャリア採用比率）", url: "https://www.fsi.co.jp/recruit/environment/index.html" },
  { label: "富士ソフト キャリア採用 職種一覧", url: "https://job.axol.jp/qd/c/fujisoft/job/list" },
  { label: "富士ソフト キャリア採用 業務系システムエンジニア（北九州・福岡・熊本）", url: "https://job.axol.jp/qd/c/fujisoft/job/detail/6lwLEN-rtoz3-" },
  { label: "富士ソフト キャリア採用 オープン系言語による金融系システム開発（都内）", url: "https://job.axol.jp/qd/c/fujisoft/job/detail/XJX7g2LTT9xmplXqS" },
  { label: "富士ソフト キャリア採用 製品開発システムエンジニア/ポテンシャル採用（関西）", url: "https://job.axol.jp/qd/c/fujisoft/job/detail/XErv7NmGazVvYHEZS" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月25日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

const years = [
  ["1年", 13],
  ["2年", 16],
  ["3年", 48],
  ["4年", 6],
  ["5年以上", 39],
  ["年数の記載なし", 53],
  ["必須要件の欄なし", 14],
] as const;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "富士ソフトに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">富士ソフトに第二新卒で入れる？新卒採用は「卒業後3年以内・就業経験なし」が条件・キャリア採用189件の必須年数【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">就業経験なし</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">既卒の人が新卒採用に応募する条件</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">29件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">必須の経験年数が1〜2年の求人（189件中）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">450万円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">想定年収の下限で最も多い額（126件）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">244人</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">中途採用の実績（厚労省DB）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">富士ソフトの新卒採用には、卒業後3年以内の人も応募できますが、<strong>「就業経験のない方」</strong>に限られます（2028年度の募集要項）。正社員として働いた第二新卒の人の窓口はキャリア採用です。キャリア採用の求人189件を当サイトで全件読んだところ、「第二新卒」と書かれた求人は0件でしたが、<strong>必須の経験年数が1〜2年の求人が29件</strong>あり、そのうち13件は「開発経験1年以上」のように1年から応募できる条件でした。</p>
          <p className="text-xs text-text-muted mt-3">富士ソフトの採用サイト・キャリア採用の職種一覧と、厚生労働省のデータベースを2026年12月25日に確認しました。求人の数は時期によって変わります。</p>
        </div>

<h2>第二新卒の人が応募できるか</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">あなたの状況</th>
<th className="p-3 text-left min-w-[7rem]">新卒採用（2028年度）</th>
<th className="p-3 text-left min-w-[7rem]">キャリア採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員として働いた経験がある</td><td className="p-3 text-text-secondary">対象外（就業経験のないことが条件）</td><td className="p-3 text-text-secondary">求人ごとの必須要件を満たせば応募できる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2025年3月以降に卒業し、就業経験がない</td><td className="p-3 text-text-secondary">応募できる（自由応募）</td><td className="p-3 text-text-secondary">同上</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2025年2月以前に卒業した</td><td className="p-3 text-text-secondary">対象外（卒業後3年以内が条件）</td><td className="p-3 text-text-secondary">同上</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※富士ソフト 新卒採用募集要項（2028年3月卒業予定者）とキャリア採用の職種一覧をもとにした当サイトの整理です（2026年12月25日確認）。</p>
<p className="mb-10">新卒採用の募集職種は技術・営業・管理系（若干名）の3つで、学校推薦と自由応募があります。自由応募の欄に「2028年3月卒業予定の方、または卒業後3年以内（2025年3月以降卒業）の就業経験のない方がご応募いただけます」と書かれています。会社説明会への参加とエントリーシートの提出が正式な応募の条件で、選考は書類選考・適性検査・一次面接・最終面接の順に進みます。</p>

<h2>キャリア採用189件の必須の経験年数</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[10rem]">必須要件の経験年数（最も長いもの）</th>
<th className="p-3 text-right">求人数</th>
</tr>
</thead>
<tbody>
{years.map(([n, c]) => (
<tr key={n} className="border-b border-gray-100"><td className="p-3 font-bold text-navy">{n}</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">{c}件</td></tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※富士ソフト キャリア採用の職種一覧に掲載されていた189件を当サイトで全件取得し、「この求人で求められる必須要件」欄から「◯年以上」などの記載を機械的に抜き出して、最も長い年数で分類しました（2026年12月25日確認）。</p>
<p className="mb-4">必須の経験年数が1年の求人は13件で、たとえば次のような条件です。</p>
<ul className="list-disc pl-6 space-y-2 mb-4 text-sm">
<li><strong>業務系・制御組込み系システムエンジニア（北九州・福岡・熊本）</strong>：「開発経験１年以上（開発言語不問。何らか開発経験をお持ちの方）」</li>
<li><strong>オープン系言語による金融系システム開発（都内・福岡）</strong>：Java・.NETなどの開発経験1年以上。金融系の業務知識は不要</li>
<li><strong>製品開発システムエンジニア/ポテンシャル採用（関西）</strong>：C/C++/C#/Javaなどによる製品開発の経験1年以上</li>
<li><strong>COBOL言語による金融系システム開発（都内）</strong>：COBOLの開発経験1年以上と、金融系の業務知識</li>
</ul>
<p className="mb-10">いずれも、システム開発や金融業務などの実務経験が前提です。求人の名前に「20代から活躍中」と付いたものが7件あり、若手の採用を意識した求人もあります。</p>

<h2>キャリア採用の想定年収と職種</h2>
<p className="mb-4">想定年収が書かれた186件のうち、<strong>126件は下限が450万円</strong>でした。全体の範囲は450万円〜951万円で、いずれも月20時間の残業をした場合の超過勤務手当を含みます。経験1年以上の13件は、すべて想定年収450万〜741万円でした。求人の多い区分は、プロジェクトリーダー・プロジェクトマネージャー42件、SE（制御・組込系）40件、SE（Web・オープン系）39件、営業・営業企画21件、インフラエンジニア19件です。</p>
<p className="mb-10">新卒の基本給（2027年4月入社者の予定額）は、大学卒が月246,000円、大学院（修士）が月260,000円です。残業20時間などを含む想定月額は、大学卒294,000円、修士311,000円と案内されています。</p>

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
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">中途採用の実績</td><td className="p-3 text-text-secondary">244人（男性169人・女性75人）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員の採用の競争倍率</td><td className="p-3 text-text-secondary">男性4.6倍・女性4.0倍</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">キャリア採用比率</td><td className="p-3 text-text-secondary">2023年29.4%・2024年24.4%・2025年22.8%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員の月の平均残業時間</td><td className="p-3 text-text-secondary">5.4時間（2025年度）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年次有給休暇の取得率</td><td className="p-3 text-text-secondary">78.2%（2025年度）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">派遣社員から正社員への転換</td><td className="p-3 text-text-secondary">13人（男性7人・女性6人）</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」（2026年12月25日版・2025年12月時点）と、富士ソフト 採用サイトの働く環境（キャリア採用比率・2026年2月10日公開）。</p>
<p className="mb-10">中途採用は年間244人の規模で、採用全体の2割以上をキャリア採用が占めています。競争倍率は約4倍で、<Link href="/knowledge/calbee-dai2-shinsotsu/" className={link}>カルビー</Link>（約150倍）や野村総合研究所（総合職で13〜17倍）と比べると低い水準です。SIerを広く検討する場合は、<Link href="/knowledge/scsk-dai2-shinsotsu/" className={link}>SCSK</Link>や<Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータ</Link>の第二新卒の条件とも比べてください。</p>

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
          <li><Link href="/knowledge/scsk-dai2-shinsotsu/" className={link}>SCSKに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/fujitsu-dai2-shinsotsu/" className={link}>富士通に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nri-dai2-shinsotsu/" className={link}>野村総合研究所に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/ponycanyon-dai2-shinsotsu/" className={link}>ポニーキャニオンに第二新卒で入れるか</Link></li>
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
