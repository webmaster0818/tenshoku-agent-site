import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tenshoku-obosu/" },
  title: "転職の応募数の目安は？平均9.6件でも約6割は3件以内で決定・内定1社あたり4〜6件【2026年9月調査】",
  description:
    "転職で何社に応募するかの目安を、マイナビの2026年9月調査で確認しました。中途入社した正社員の応募数は平均9.6件ですが、3件以内が58.3%、5件以内が78.8%です。年代別の平均、内定1社あたりの応募数、応募を増やす判断の基準も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職の応募数の目安は？平均9.6件・約6割は3件以内で決定",
    description: "中途入社した正社員の応募数の分布と、内定1社あたりに必要な応募数を調査データから計算しています。",
  },
};

const CHECKED = "2026年12月24日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "転職では何社に応募するのが目安ですか？", a: "最初は5件前後が目安です。マイナビの2026年9月の調査では、中途入社した正社員の58.3%が3件以内、78.8%が5件以内の応募で決まっています。書類選考の通過が少ない場合は、応募先の条件を見直してから追加してください。" },
  { q: "応募数の平均は何件ですか？", a: "同調査では、直近3か月に中途入社した正社員の平均は9.6件です。マイナビの転職活動実態調査（2025年）では、2025年に転職した人の平均が13.6件でした。調査の対象と時期によって差があります。" },
  { q: "1社だけの応募で転職先が決まることはありますか？", a: "あります。同調査では、1件の応募で今の職場に決まった人が30.2%で、最も多い回答でした。ただし、不採用だった場合に活動が止まるため、日程に余裕があれば2〜3件を並行するほうが安全です。" },
  { q: "10社以上応募するのは多すぎますか？", a: "多すぎるとはいえません。同調査では18.0%の人が10件以上に応募しています。書類選考がほとんど通らない状態で10件を超えた場合は、件数を増やすよりも、応募条件と職務経歴書の見直しを優先してください。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "マイナビ 中途採用・転職活動の定点調査（2026年9月度）", url: "https://career-research.mynavi.jp/wp-content/uploads/2026/10/202609_chutoteiten.pdf" },
  { label: "マイナビ 中途採用・転職総括レポート（2026年版）", url: "https://career-research.mynavi.jp/wp-content/uploads/2026/06/2026career-report.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "転職の応募数の目安" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">転職の応募数の目安は？平均9.6件でも約6割は3件以内で決定・内定1社あたり4〜6件【2026年9月調査】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">9.6件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">転職先が決まるまでの平均応募数</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">58.3%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">応募3件以内で決まった人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">78.8%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">応募5件以内で決まった人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">4〜6件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">内定1社あたりの応募数（当サイト計算）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">直近3か月に中途入社した正社員が、今の職場に決まるまでに応募した求人は<strong>平均9.6件</strong>です。ただし、平均は多く応募した一部の人に引き上げられており、<strong>3件以内で決まった人が58.3%、5件以内が78.8%</strong>を占めます。最初は<strong>5件前後</strong>を目安に応募し、書類選考の通過状況を見て追加する進め方が、データに合っています。</p>
          <p className="text-xs text-text-muted mt-3">株式会社マイナビ「中途採用・転職活動の定点調査（2026年9月度）」の公表値をもとに、累計と比率は当サイトで計算しました。回答者は330人です。</p>
        </div>

<h2>転職先が決まるまでの応募数の分布</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">応募した求人数</th>
<th className="p-3 text-right">割合</th>
<th className="p-3 text-right">累計</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">1件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">30.2%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">30.2%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">15.5%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">45.7%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">3件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">12.6%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">58.3%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">4件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.5%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">60.8%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">5件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">18.0%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">78.8%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">6〜9件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.1%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">81.9%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">10〜14件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">8.6%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">90.5%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">15〜19件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.4%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">92.9%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">20〜29件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.4%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">96.3%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">30件以上</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.6%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">99.9%</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※マイナビ「中途採用・転職活動の定点調査（2026年9月度）」。直近3か月に中途入社した20〜50代の正社員330人（ウェイトバック後）の回答。累計は当サイトの計算で、四捨五入のため合計は100%になりません。</p>
<p className="mb-10">回答を少ない順に並べたときの真ん中の人は3件です。平均の9.6件は、10件以上応募した18.0%の人が押し上げた値のため、「平均に届いていないから足りない」と考える必要はありません。</p>
<h2>年代別・男女別の平均</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">区分</th>
<th className="p-3 text-right">応募数</th>
<th className="p-3 text-right">面接した企業数</th>
<th className="p-3 text-right">内定した企業数</th>
<th className="p-3 text-right">活動期間</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">全体</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">9.6件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">6.0社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.9社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.5か月</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">20代</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">4.9件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.3社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.6社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.9か月</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">30代</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">7.2件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.3社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.7社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.1か月</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">40代</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">15.4件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">13.0社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.0社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">4.1か月</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">50代</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">7.7件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.5社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.6社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.5か月</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">男性</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">11.2件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">7.2社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.0社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.9か月</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">女性</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">5.3件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.8社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.6社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.6か月</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※同調査。40代は59人、50代は32人と回答者が少なく、一部の人の値で平均が大きく動きます。</p>
<p className="mb-10">20代は応募数が最も少なく、内定した企業数は最も多い結果でした。40代は応募数の平均が最も多く、活動期間も長くなっています。40代でも1件で決まった人が40.0%いるため、応募数は経験と求人の合い方で大きく変わります。</p>
<p className="mb-10">同じ調査の全体平均は、2025年9月が7.2件、12月が9.3件、2026年3月が12.3件、6月が11.9件、9月が9.6件でした。調査月によって5件ほどの幅があり、平均値は「おおよそ10件前後」と読むのが無難です。</p>
<h2>内定1社を得るために必要な応募数</h2>
<p className="mb-4">応募数の平均を内定数の平均で割ると、内定1社あたりの応募数の目安が分かります。対象者が異なる3つの集計で計算しました。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">集計の対象</th>
<th className="p-3 text-right">応募</th>
<th className="p-3 text-right">面接</th>
<th className="p-3 text-right">内定</th>
<th className="p-3 text-right">内定1社あたりの応募</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">転職活動中・活動予定・入社後の正社員（1,386人）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">6.1件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.5件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.5件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">約4.1件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">直近3か月に中途入社した正社員（330人）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">9.6件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">6.0社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.9社</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">約5.1件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2025年に転職した正社員（467人）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">13.6件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">3.8件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">2.3件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">約5.9件</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※上の2行は定点調査（2026年9月度）、3行目はマイナビ「中途採用・転職総括レポート（2026年版）」に掲載された転職活動実態調査（2025年）。内定1社あたりの応募は、平均値どうしを割った当サイトの計算です。</p>
<p className="mb-10">いずれの集計でも、<strong>内定1社あたりの応募は4〜6件</strong>の範囲に収まりました。2社の内定を比べて決めたい場合は、8〜12件が計算上の目安です。</p>
<h2>応募数を増やすか、応募先を見直すかの判断</h2>
<p className="mb-4">企業側の集計では、直近1か月の応募者は平均36.9人、書類選考の通過は19.1人でした。書類の通過率は約52%です（当サイト計算）。自分の結果と比べると、次に直す点を絞れます。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">状況</th>
<th className="p-3 text-left min-w-[7rem]">考えられる原因</th>
<th className="p-3 text-left min-w-[7rem]">次に行うこと</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">5件応募して書類通過が0〜1件</td><td className="p-3 text-text-secondary">必須のスキル・経験と求人が合っていない</td><td className="p-3 text-text-secondary">応募数を増やす前に、必須条件を満たす求人へ絞り直し、職務経歴書を求人ごとに直す</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">書類は通るが面接で止まる</td><td className="p-3 text-text-secondary">転職理由や実績の説明が伝わっていない</td><td className="p-3 text-text-secondary">面接の回答を見直す。応募の追加は並行して3件程度にとどめる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">面接は進むが内定がない</td><td className="p-3 text-text-secondary">経験の近い候補者と比べられている</td><td className="p-3 text-text-secondary">応募先の業種・規模を広げ、5件前後を追加する</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">内定が1社で迷っている</td><td className="p-3 text-text-secondary">比較の材料が足りない</td><td className="p-3 text-text-secondary">回答期限を確認し、選考中の企業の日程を調整する</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※5件・3件などの件数は、上の調査結果をもとにした当サイトの目安です。</p>
<p className="mb-10">同じ調査で、企業が書類選考で不通過にした理由は「募集職種に必要なスキルが不足していた」が37.0%で最多でした。次いで「必要な職務経験」に関する理由が31.6%です。応募数を増やすだけでは解決しにくいため、求人票の必須条件を先に確認してください。</p>
<h2>一度に応募する件数の考え方</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>同時に進める件数は、面接の日程から逆算する</strong>：在職中に平日の面接を受けられる日数は限られます。週に2社までなら、同時に選考が進む企業を4〜5社に抑えると準備の時間を確保できます（当サイトの目安）。</li>
<li><strong>志望度の近い企業を同じ週に応募する</strong>：内定の時期がそろい、回答期限内に比べやすくなります。</li>
<li><strong>紹介された求人をすべて受けない</strong>：転職エージェントから多くの求人を紹介されても、必須条件と年収・勤務地が合わないものは断って構いません。断る理由を伝えると、次の紹介の精度が上がります。</li>
<li><strong>選考中の企業を記録する</strong>：複数のサービスから同じ企業に応募すると、二重応募になります。<Link href="/knowledge/multiple/" className={link}>複数のエージェントを使うときの注意点</Link>もあわせて確認してください。</li>
</ul>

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
          <li><Link href="/knowledge/flow/" className={link}>転職エージェントの使い方と流れ</Link></li>
          <li><Link href="/knowledge/when-to-start/" className={link}>転職活動を始める時期</Link></li>
          <li><Link href="/knowledge/multiple/" className={link}>複数の転職エージェントを使うコツ</Link></li>
          <li><Link href="/knowledge/kyuryo-yasusugiru/" className={link}>給料が安すぎるかを確かめる方法</Link></li>
          <li><Link href="/knowledge/interview-prep/" className={link}>面接対策</Link></li>
          <li><Link href="/knowledge/tenshoku-site-koshinbi/" className={link}>転職サイトの求人の更新日</Link></li>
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
