import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ponycanyon-dai2-shinsotsu/" },
  title: "ポニーキャニオンに第二新卒で入れる？新卒採用の既卒は「職歴なし」が条件・2024年度は第二新卒採用を実施【公式で確認】",
  description:
    "ポニーキャニオンに第二新卒で応募できるかを公式サイトで確認しました。新卒採用は既卒も対象ですが職歴のない人に限られます。2024年度は第二新卒採用を実施しており、現在のキャリア採用6件の必須条件も整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ポニーキャニオンに第二新卒で入れる？応募条件を公式で確認",
    description: "新卒採用の既卒の条件、2024年度の第二新卒採用、キャリア採用6件の必須条件を公式サイトで確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "ポニーキャニオンに第二新卒の採用枠はありますか？", a: "キャリア採用サイトに「2024年度第二新卒採用」のページがあり、第二新卒向けの採用を行った実績があります。2026年12月25日時点ではエントリーの受付は終了しており、次の募集の予定は公表されていません。" },
  { q: "新卒採用に既卒で応募できますか？", a: "2027年度新卒採用の応募資格は、2021年4月1日〜2027年3月31日に大学院・大学・短大・専門学校を卒業または卒業見込みの人で、既卒の人は「職歴（アルバイトは除く）の無い方」に限られていました。正社員として働いた経験がある人は対象外です。" },
  { q: "年齢制限はありますか？", a: "新卒採用の公式FAQでは、応募資格に該当していれば年齢制限はないと回答しています。一方、キャリア採用の法務職のように、求人ごとに年齢の目安が書かれている場合があります。" },
  { q: "業界未経験でキャリア採用に応募できますか？", a: "2026年12月25日に確認したキャリア採用の正社員・契約社員5件は、いずれも業界や職種の実務経験が必須でした。採用サイトは、未経験の人にはキャリア登録の活用を案内しています。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ポニーキャニオン 採用情報", url: "https://www.ponycanyon.biz/recruit/" },
  { label: "ポニーキャニオン キャリア採用サイト（2024年度第二新卒採用・キャリア登録）", url: "https://job.axol.jp/pm/c/ponycanyon/public/top" },
  { label: "ポニーキャニオン 2027年度新卒採用 募集要項", url: "https://www.ponycanyon.co.jp/new-career/2027/guideline/" },
  { label: "ポニーキャニオン 2027年度新卒採用 よくあるご質問", url: "https://www.ponycanyon.co.jp/new-career/2027/faq/" },
  { label: "ポニーキャニオン キャリア採用 法務（国内法務 / 海外法務）", url: "https://job.axol.jp/pm/c/ponycanyon/job/detail/pHsrFKKyGkMb-" },
  { label: "ポニーキャニオン キャリア採用 人事（採用・育成・評価・報酬）", url: "https://job.axol.jp/pm/c/ponycanyon/job/detail/L2wLENwzTjF3-" },
  { label: "ポニーキャニオン キャリア採用 人事（労務・総務）", url: "https://job.axol.jp/pm/c/ponycanyon/job/detail/LZ6NgRvVK-ML-" },
  { label: "ポニーキャニオン キャリア採用 A＆R", url: "https://job.axol.jp/pm/c/ponycanyon/job/detail/TlX6TEJtoJzt-" },
  { label: "ポニーキャニオン キャリア採用 アニメ・アーティスト宣伝プロデューサー", url: "https://job.axol.jp/pm/c/ponycanyon/job/detail/L1wngZx4TSSY-" },
  { label: "ポニーキャニオン キャリア採用 ライブ・イベント制作アシスタント", url: "https://job.axol.jp/pm/c/ponycanyon/job/detail/p9wN0IVitHQR-" },
];

const jobs = [
  { name: "法務（国内法務 / 海外法務）", type: "正社員", must: "エンタメ・コンテンツ領域で3年以上の法務・契約実務（新卒不可）。25歳位〜45歳位", pay: "募集要項に金額の記載なし" },
  { name: "人事（採用・育成・評価・報酬）", type: "正社員", must: "採用・人事評価・研修の実務5年以上、事業会社での戦略立案やマネジメント5年以上", pay: "年俸500万〜735万円＋期末賞与" },
  { name: "人事（労務・総務）", type: "正社員", must: "50人以上の事業会社での労務・総務の実務5年以上", pay: "年俸500万〜735万円＋期末賞与（固定残業代を含む）" },
  { name: "A＆R", type: "契約社員", must: "音楽業界での制作・A＆Rの実務経験", pay: "メンバー年俸462万〜672万円、リーダー候補672万〜945万円（各＋期末賞与）" },
  { name: "アニメ・アーティスト宣伝プロデューサー", type: "契約社員", must: "エンタメ業界での実務経験、SNS運用と素材制作のスキル", pay: "年俸400万〜800万円" },
  { name: "ライブ・イベント制作アシスタント", type: "アルバイト", must: "—", pay: "時給1,300円" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ポニーキャニオンに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">ポニーキャニオンに第二新卒で入れる？新卒採用の既卒は「職歴なし」が条件・2024年度は第二新卒採用を実施【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">職歴なし</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒採用に既卒で応募する条件</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">受付終了</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">2024年度第二新卒採用</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">6件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">キャリア採用・アルバイトの募集</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">約402万円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒の初年度年俸（固定残業代込み）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">ポニーキャニオンの新卒採用は既卒の人も対象ですが、<strong>「職歴（アルバイトは除く）の無い方」</strong>に限られます（2027年度の募集要項）。正社員として働いた第二新卒の人は、新卒採用には応募できません。一方、キャリア採用サイトには<strong>「2024年度第二新卒採用」</strong>のページがあり、第二新卒向けの採用を行った実績があります。2026年12月25日時点では受付が終了しており、現在のキャリア採用は実務経験を求める求人だけでした。</p>
          <p className="text-xs text-text-muted mt-3">ポニーキャニオンの採用情報・キャリア採用サイト・新卒採用サイトを2026年12月25日に確認しました。</p>
        </div>

<h2>第二新卒の人が応募できるか</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">あなたの状況</th>
<th className="p-3 text-left min-w-[7rem]">新卒採用</th>
<th className="p-3 text-left min-w-[7rem]">キャリア採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員として働いた経験がある</td><td className="p-3 text-text-secondary">対象外（既卒は職歴なしが条件）</td><td className="p-3 text-text-secondary">求人ごとの実務経験を満たせば応募できる。第二新卒採用が再開されれば対象になりうる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">卒業後、アルバイトだけで働いている</td><td className="p-3 text-text-secondary">卒業時期の条件を満たせば応募できる（アルバイトは職歴に含まない）</td><td className="p-3 text-text-secondary">同上</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">業界未経験</td><td className="p-3 text-text-secondary">—</td><td className="p-3 text-text-secondary">現在の正社員・契約社員の求人は経験が必須。キャリア登録を案内</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※ポニーキャニオン 2027年度新卒採用の募集要項・FAQとキャリア採用サイトをもとにした当サイトの整理です（2026年12月25日確認）。</p>
<p className="mb-10">2027年度の新卒採用の応募資格は、2021年4月1日〜2027年3月31日に大学院・大学・短大・専門学校を卒業または卒業見込みの人でした。学部学科や国籍は問わず、公式FAQでは応募資格に該当すれば年齢制限はないと回答しています。2027年新卒採用はすでに終了しており、2028年度の募集要項は2026年12月25日時点の採用ページには掲載されていませんでした。</p>

<h2>2024年度の第二新卒採用</h2>
<p className="mb-4">キャリア採用サイトのトップには「2024年度第二新卒採用」のページが残っており、「やっぱりエンタメを仕事にしたい───。」という呼びかけとともに、「第二新卒採用では、これまでの努力した経験を生かして、新たなステージで一緒に活躍していただける方を求めています」と案内されています。表示は「エントリー受付終了しました」で、応募資格・募集要項の詳細は確認できませんでした。</p>
<p className="mb-10">2025年度以降に第二新卒採用が行われたかどうかは、採用サイトでは確認できません。次の募集を見逃さないためには、キャリア採用サイトの「キャリア登録」を使う方法があります。登録すると、合う職種がある場合に選考の案内が届く仕組みで、採用サイトは「未経験でもポニーキャニオンに興味のある方はキャリア登録を有効活用していただけます」としています。</p>

<h2>現在のキャリア採用の募集と必須条件</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">職種</th>
<th className="p-3 text-left min-w-[5rem]">雇用形態</th>
<th className="p-3 text-left min-w-[10rem]">必須条件</th>
<th className="p-3 text-left min-w-[7rem]">給与</th>
</tr>
</thead>
<tbody>
{jobs.map((j) => (
<tr key={j.name} className="border-b border-gray-100"><td className="p-3 font-bold text-navy">{j.name}</td><td className="p-3 text-text-secondary">{j.type}</td><td className="p-3 text-text-secondary">{j.must}</td><td className="p-3 text-text-secondary">{j.pay}</td></tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※ポニーキャニオン 採用情報に掲載されていた6件の募集要項を当サイトで整理（2026年12月25日確認）。</p>
<p className="mb-10">正社員と契約社員の5件は、いずれも業界または職種の実務経験が必須でした。人事の2件は経験5年以上、法務は3年以上で「新卒不可」と明記されています。社会人経験が1〜3年の第二新卒の人が応募できるのは、経験の条件を満たす一部の職種に限られます。エンタメ業界の仕事を広く探す場合は、<Link href="/knowledge/sonymusic-dai2-shinsotsu/" className={link}>ソニー・ミュージック</Link>のように第二新卒の受け入れ方が異なる会社も比べてください。</p>

<h2>新卒採用の待遇（2027年度）</h2>
<p className="mb-10">2027年度の新卒採用は総合職の若干名で、募集事業は音楽・アニメ・映像です。初年度の年俸は4,023,600円と期末賞与で、年俸には月45時間分の固定残業代（1,002,444円〜）が含まれます。勤務は本社（東京・六本木一丁目）の完全フレックスタイム制（標準労働時間7.5時間）です。ポニーキャニオンは厚生労働省の「女性の活躍推進企業データベース」に掲載がなく、中途採用の人数などの公的な数値は確認できませんでした。</p>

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
          <li><Link href="/knowledge/sonymusic-dai2-shinsotsu/" className={link}>ソニー・ミュージックに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/magazinehouse-dai2-shinsotsu/" className={link}>マガジンハウスに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/zozo-dai2-shinsotsu/" className={link}>ZOZOに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/fujisoft-dai2-shinsotsu/" className={link}>富士ソフトに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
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
