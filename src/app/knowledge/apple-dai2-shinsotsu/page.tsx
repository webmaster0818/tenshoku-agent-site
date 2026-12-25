import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/apple-dai2-shinsotsu/" },
  title: "Appleに第二新卒で入れる？日本の求人70件に「第二新卒」の記載は0件・Apple Storeは経験不問の職種あり【公式で確認】",
  description:
    "Appleに第二新卒で応募できるかを、公式採用サイトの日本の求人70件で確認しました。「第二新卒」と書かれた求人は0件で、オフィス勤務は5年以上の経験を求める求人が22件あります。経験の条件がないApple Storeの職種と英語の条件も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "Appleに第二新卒で入れる？日本の求人70件を集計",
    description: "公式採用サイトの求人を全件読み、必須の経験年数と英語の条件を集計しています。",
  },
};

const CHECKED = "2026年12月26日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "Appleに第二新卒の採用枠はありますか？", a: "ありません。日本の求人70件に「第二新卒」「新卒」と書かれたものはなく、募集中の職種ごとに応募条件を満たしているかで判断されます。" },
  { q: "社会人経験が1〜2年でも応募できますか？", a: "Apple Storeのスペシャリストとテクニカルスペシャリストは、必須条件に職務経験がないため応募できます。オフィス勤務などの求人では、2年以上を条件とするものが2件、3年以上が4件です。" },
  { q: "英語ができないと応募できませんか？", a: "Apple Storeのスペシャリストとテクニカルスペシャリストは、日本語の読み書きと会話が必須で、英語は必須とされていません。オフィス勤務などの求人は52件中38件に英語の記載があります。" },
  { q: "Appleのインターンに第二新卒でも応募できますか？", a: "応募できません。日本で募集中のインターン2件は、いずれも学位課程に在籍していることが条件です。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "Apple 採用情報（日本）職種の検索結果", url: "https://jobs.apple.com/ja-jp/search?location=japan-JPNC" },
  { label: "Apple 採用情報 JP-Specialist", url: "https://jobs.apple.com/ja-jp/details/114438107/jp-specialist" },
  { label: "Apple 採用情報 JP-テクニカルスペシャリスト", url: "https://jobs.apple.com/ja-jp/details/114438210/jp-technical-specialist" },
  { label: "Apple 学生向け職種とインターンシップ", url: "https://www.apple.com/careers/jp/work-at-apple/students.html" },
  { label: "Apple Storeの職種と機会", url: "https://www.apple.com/careers/jp/work-at-apple/retail.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "Appleに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">Appleに第二新卒で入れる？日本の求人70件に「第二新卒」の記載は0件・Apple Storeは経験不問の職種あり【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">0件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">「第二新卒」と書かれた求人（70件中）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">22件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">5年以上の経験が必要なオフィス勤務などの求人（52件中）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">2職種</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">必須の経験がないApple Storeの職種</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">38件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">英語の記載があるオフィス勤務などの求人（52件中）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">Appleには第二新卒専用の採用枠がなく、募集中の職種に個別に応募します。日本の求人70件を当サイトで全件読んだところ、<strong>「第二新卒」の記載は0件</strong>でした。オフィス勤務などの52件は経験者向けが中心ですが、<strong>Apple Storeのスペシャリストとテクニカルスペシャリストは、必須条件に職務経験がありません</strong>。</p>
          <p className="text-xs text-text-muted mt-3">Appleの採用サイト（日本）を2026年12月26日に確認しました。求人の数は時期によって変わります。求人の英語表記は当サイトで要約しています。</p>
        </div>

<h2>日本の求人70件の必須の経験年数</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">最低限必要な経験年数</th>
<th className="p-3 text-right min-w-[6rem]">オフィス勤務など（52件）</th>
<th className="p-3 text-right min-w-[6rem]">Apple Store（15件）</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年数の記載なし</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">24件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">7件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">2件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">0件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">3年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">4件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">4件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">5年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">5件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">3件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">7〜8年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">6件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">1件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">10年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">11件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">0件</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※採用サイトで勤務地「日本」の検索結果に表示された77件から、勤務地違いの重複を除いた70件を集計しました。表に含まれない3件は、インターン2件と障がい者採用1件です。応募条件の欄に書かれた年数で分類し、「3〜6年」のような幅のある記載は短いほうを使っています。</p>
<p className="mb-4">オフィス勤務などの求人52件のうち、5年以上の経験を求めるものは22件で、10年以上も11件あります。3年以下で応募できると明記された求人は6件にとどまります。年数の記載がない24件にも、「シニアレベルの経験」や「シニアメンバーを率いた経験」を求める求人が含まれるため、記載がないことは未経験可を意味しません。</p>
<p className="mb-10">「第二新卒」「新卒」と書かれた求人は1件もありませんでした。日本の新卒一括採用のような窓口は採用サイトで確認できず、募集中の職種に個別に応募する方式です。</p>

<h2>第二新卒の人が検討しやすい職種</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">職種</th>
<th className="p-3 text-left min-w-[6rem]">必要な条件（抜粋）</th>
<th className="p-3 text-left min-w-[6rem]">経験の条件</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">スペシャリスト（Apple Store）</td><td className="p-3 text-text-secondary">夜間・週末・祝日を含むシフトで勤務できること、日本語の読み書きと会話が堪能であること</td><td className="p-3 text-text-secondary">必須の経験なし。小売や接客の経験は望ましい条件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">テクニカルスペシャリスト（Apple Store）</td><td className="p-3 text-text-secondary">同上</td><td className="p-3 text-text-secondary">必須の経験なし</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">オペレーションエキスパート（Apple Store）</td><td className="p-3 text-text-secondary">同上、製品を持ち上げて運べること</td><td className="p-3 text-text-secondary">小売・セールスの経験、または関連する職歴</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">Apple Personal Setup Specialist（横浜）</td><td className="p-3 text-text-secondary">流暢な日本語、シフト・土日祝の勤務、Apple製品の知識</td><td className="p-3 text-text-secondary">年数の記載なし。セールスや接客の実績は望ましい条件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">光学コーティング・プロセスエンジニア（横浜）</td><td className="p-3 text-text-secondary">光学薄膜プロセスの開発などの実務経験</td><td className="p-3 text-text-secondary">2年以上</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">データセンターエンジニア（東京）</td><td className="p-3 text-text-secondary">データセンター運用の専門知識、日本語と業務で使える英語</td><td className="p-3 text-text-secondary">3年以上</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※各求人の「最低限必要な条件」から抜粋しました。スペシャリストは、フルタイム・パートタイム・期間限定のパートタイムの働き方があると記載されています。</p>
<p className="mb-10">社会人経験が短い人にとって、最も条件が合いやすいのはApple Storeのスペシャリストとテクニカルスペシャリストです。Appleは学生向けページで、直営店などの職種について「技術的な経験は問いません」と案内しています。フルタイムの正社員を希望する場合は、雇用形態を応募時に確認してください。</p>

<h2>インターンは在学中の人だけが対象</h2>
<p className="mb-10">日本で募集中のインターンは、Apple Media Products InternとApple Pay Business Development Internの2件です。どちらも学位課程に在籍していることが条件で、卒業後の第二新卒の人は応募できません。日本語と英語はどちらもビジネスレベルが必要です。</p>

<h2>英語力と学歴の条件</h2>
<p className="mb-4">オフィス勤務などの求人52件のうち38件は、応募条件の欄に英語についての記載があります。採用サイトも「コーポレートの役割では英語のスキルが必要となる場合があります」と案内しています。Apple Storeのスペシャリストとテクニカルスペシャリストの必須条件は現地の言語（日本語）で、英語は必須とされていません。マネージャーは英語も条件に含まれます。</p>
<p className="mb-10">学歴は、学士号または同等の経験を条件とする求人があります。学生向けページでは「学位に関係なく、そして技術分野か否かにかかわらず、様々な分野から幅広く優秀な人材を求めています」と説明しています。</p>

<h2>第二新卒からAppleを目指す方法</h2>
<ol className="list-decimal pl-6 mb-4 space-y-2">
<li><strong>Apple Storeの職種に応募する</strong>：経験年数の条件がなく、社会人1〜2年目でも応募できます。</li>
<li><strong>関連する業界で3〜5年の経験を積む</strong>：オフィス勤務の求人は、代理店、通信、決済、品質保証などの実務経験を求めるものが中心です。目標の職種の応募条件を先に読み、足りない経験を確認してください。</li>
<li><strong>英語を業務で使える水準にする</strong>：英語を条件とする求人が多いため、英語を使う業務の経験は応募先を広げます。</li>
</ol>
<p className="mb-10">外資系のIT企業を比べる場合は、<Link href="/knowledge/microsoft-dai2-shinsotsu/" className={link}>日本マイクロソフト</Link>、<Link href="/knowledge/amazon-dai2-shinsotsu/" className={link}>Amazon</Link>、<Link href="/knowledge/salesforce-dai2-shinsotsu/" className={link}>セールスフォース</Link>の応募条件も参考になります。応募先を相談したい場合は、<Link href="/knowledge/gaishi-agent/" className={link}>外資系に強い転職エージェント</Link>の比較をご覧ください。</p>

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
          <li><Link href="/knowledge/microsoft-dai2-shinsotsu/" className={link}>日本マイクロソフトに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/amazon-dai2-shinsotsu/" className={link}>Amazonに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/salesforce-dai2-shinsotsu/" className={link}>セールスフォースに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/tokyo-electron-dai2-shinsotsu/" className={link}>東京エレクトロンに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/gaishi-agent/" className={link}>外資系に強い転職エージェント</Link></li>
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
