import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/hiroshima-agent/" },
  title: "広島の転職エージェント｜広島県の公開求人3,600件を集計、年収の中央値は400万〜630万円・広島市が62.0%【2027年1月】",
  description:
    "広島県で転職エージェントを使う前に確認したい求人の状況を、2027年1月2日に公式サイトと厚生労働省の統計で確認しました。マイナビ転職エージェントの広島県の公開求人3,600件を、市・職種・年収・条件で集計しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "広島の転職エージェント：広島県の公開求人3,600件の年収と勤務地の内訳",
    description: "広島県の公開求人3,600件を当サイトが集計し、市別の件数、年収の中央値、勤務地限定の求人の割合を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const cards = [
  { v: "3,600件", l: "マイナビ転職エージェントの広島県の公開求人" },
  { v: "400万〜630万円", l: "求人の年収の下限・上限の中央値（2,604件）" },
  { v: "62.0%", l: "広島県内の勤務地のうち広島市の求人" },
  { v: "1.30倍", l: "広島県の有効求人倍率（令和8年11月・就業地別）" },
];

const faqData = [
  {
    q: "広島県の求人を扱う転職エージェントの求人数はどのくらいですか？",
    a: "2027年1月2日に公式サイトで確認したところ、マイナビ転職エージェントの勤務地「広島県」は公開求人3,600件（1,251社）・非公開求人1,178件でした。リクルートエージェントの勤務地「広島県」の一覧は「909件以上」と表示されています。2社の件数は数え方が異なるため、単純には比べられません。",
  },
  {
    q: "広島県の求人の年収はどのくらいですか？",
    a: "マイナビ転職エージェントの広島県の公開求人のうち、年収の下限と上限が表示されていた2,604件では、下限の中央値が400万円、上限の中央値が630万円でした。下限が600万円以上の求人は329件（12.6%）です。求人に提示された金額の幅であり、入社後の年収を示すものではありません。",
  },
  {
    q: "広島市以外の求人はどのくらいありますか？",
    a: "一覧の勤務地が広島県から始まる3,129件のうち、広島市（区を含む）は1,940件（62.0%）でした。広島市以外では福山市350件、東広島市213件、呉市119件、安芸郡府中町113件が続きます。",
  },
  {
    q: "広島県は求人が多い地域ですか？",
    a: "厚生労働省の一般職業紹介状況（令和8年11月分）によると、広島県の有効求人倍率（季節調整値）は、勤務地で集計した就業地別が1.30倍、ハローワークの所在地で集計した受理地別が1.32倍で、どちらも全国の1.20倍を上回っています。どちらもハローワークの統計で、転職エージェントの求人は含みません。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント 広島県の求人", url: "https://mynavi-agent.jp/jobsearch/ar_34/result.php" },
  { label: "リクルートエージェント 広島県の転職・求人", url: "https://www.r-agent.com/job_search/area-hiroshima/" },
  { label: "厚生労働省「一般職業紹介状況（令和8年11月分）について」", url: "https://www.mhlw.go.jp/stf/newpage_78177.html" },
  { label: "厚生労働省「一般職業紹介状況（令和8年11月分）」報道発表資料 第6表-1・第6表-2", url: "https://www.mhlw.go.jp/content/11602000/001784996.pdf" },
];

const cityRows: [string, string, string][] = [
  ["広島市（区を含む）", "1,940件", "62.0%"],
  ["福山市", "350件", "11.2%"],
  ["東広島市", "213件", "6.8%"],
  ["呉市", "119件", "3.8%"],
  ["安芸郡府中町", "113件", "3.6%"],
  ["尾道市", "79件", "2.5%"],
  ["三原市", "64件", "2.0%"],
  ["府中市", "46件", "1.5%"],
  ["廿日市市", "34件", "1.1%"],
];

const incomeRows: [string, string, string, string][] = [
  ["広島県の公開求人すべて", "2,604件", "400万円", "630万円"],
  ["　うち一覧の勤務地が広島県から始まる求人", "2,284件", "400万円", "600万円"],
  ["　うち一覧の勤務地が広島県以外から始まる求人", "320件", "476万円", "800万円"],
  ["　うち在宅ワーク・リモートワーク（制度あり）", "752件", "500万円", "800万円"],
  ["　うち公開・上場企業", "410件", "500万円", "830万円"],
  ["　うち第二新卒歓迎", "830件", "384.5万円", "560万円"],
  ["　うち求人名に「未経験」を含む求人", "565件", "350万円", "500万円"],
];

const occRows: [string, string][] = [
  ["施工管理（建築・設備）", "464件"],
  ["工業製品営業", "352件"],
  ["店長・販売スタッフ・調理スタッフ", "256件"],
  ["コンシューマ向け製品営業", "240件"],
  ["プログラマ・システムエンジニア（オープン・WEB）", "225件"],
  ["不動産営業・不動産仲介", "198件"],
  ["設備保全・メンテナンス", "150件"],
  ["金融・保険営業（法人営業）", "127件"],
];

const tagRows: [string, string, string][] = [
  ["年間休日120日以上", "2,852件", "79.2%"],
  ["勤務地限定", "1,734件", "48.2%"],
  ["業界未経験歓迎", "1,584件", "44.0%"],
  ["残業月20時間以下", "1,464件", "40.7%"],
  ["第二新卒歓迎", "1,184件", "32.9%"],
  ["在宅ワーク・リモートワーク（制度あり）", "1,036件", "28.8%"],
  ["公開・上場企業", "555件", "15.4%"],
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "広島の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            広島の転職エージェント｜広島県の公開求人3,600件の勤務地・年収・職種の内訳と、有効求人倍率
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {cards.map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            広島県の求人数を公式サイトで確認したところ、<strong>マイナビ転職エージェントの勤務地「広島県」は公開求人3,600件（ほかに非公開求人1,178件）</strong>でした。3,600件をすべて集計すると、年収の中央値は下限400万円・上限630万円で、<strong>広島県内の勤務地のうち62.0%が広島市</strong>、次いで福山市が11.2%です。「勤務地限定」の求人が48.2%とほぼ半数を占めます。広島県の有効求人倍率（令和8年11月・就業地別）は1.30倍で、全国の1.20倍を上回っています。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月2日に各社の公式サイトで確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>広島県の求人を扱う転職エージェントの求人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className="p-3 text-right">求人数</th>
                <th className="p-3 text-left rounded-tr-lg">数え方</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className="p-3 text-right whitespace-nowrap">3,600件</td><td className="p-3">勤務地「広島県」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/ar_34/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。1,251社。別に非公開求人1,178件と表示</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link></td><td className="p-3 text-right whitespace-nowrap">909件以上</td><td className="p-3">勤務地「広島県」の求人一覧の表示（<a href="https://www.r-agent.com/job_search/area-hiroshima/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。「件以上」の表示のため、実際の件数はこれより多い可能性があります</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※2027年1月2日に、職種などを指定せずに確認した件数です。2社は数え方が異なるため、件数は単純には比べられません。</p>
        <p className="mb-10">広島県では求人の勤務地が広島市に集まっているため、<strong>福山市・東広島市・呉市などで働きたい場合は、市の名前を指定して希望を伝える</strong>と、紹介される求人を絞り込みやすくなります。ほかの転職エージェントの広島県の求人数は、今回は確認できていません。</p>

        <h2>勤務地：広島市が62.0%、福山市が11.2%</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">一覧の勤務地（市町）</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {cityRows.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※一覧の勤務地が広島県から始まる3,129件に対する割合です。一覧の表示が「広島市中区、他」のような求人は、最初に表示された市町で数えました。市町の記載がない求人が31件あります。</p>
        <p className="mb-10">3,600件のうち、一覧の勤務地が広島県から始まる求人は3,129件（86.9%）で、残りの471件（13.1%）は「東京都」（158件）、「東京都、他」（82件）、「山口県」（56件）、「岡山県」（43件）、「大阪府」（37件）などから始まる表示でした。複数の勤務地を持つ求人などが含まれると考えられるため、<strong>広島県内で働けるかどうかは求人ごとに確認が必要</strong>です。広島市以外の勤務地の求人は1,189件あり、職種別では「工業製品営業」352件のうち福山市が41件、尾道市が29件でした。</p>

        <h2>広島県の求人の年収：中央値は400万〜630万円</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">対象の求人</th>
                <th className="p-3 text-right">年収の記載がある求人</th>
                <th className="p-3 text-right">下限の中央値</th>
                <th className="p-3 text-right rounded-tr-lg">上限の中央値</th>
              </tr>
            </thead>
            <tbody>
              {incomeRows.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※3,600件のうち、年収の下限と上限が一覧に表示されていた2,604件（72.3%）の集計です。「年齢、経験、能力を考慮のうえ」などと記載された855件や、月収で記載された求人は含みません。求人に提示された金額の幅であり、入社後の年収を示すものではありません。</p>
        <p className="mb-10">年収の下限が400万円未満の求人は933件（2,604件の35.8%）、下限が600万円以上の求人は329件（12.6%）、上限が1,000万円以上の求人は325件（12.5%）でした。<strong>「公開・上場企業」が付いた求人は上限の中央値が830万円</strong>で、全体より200万円高くなっています。一方、「第二新卒歓迎」の求人は下限の中央値が384.5万円、求人名に「未経験」を含む求人は350万円でした。</p>

        <h2>求人に付いている職種：施工管理と工業製品の営業が多い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種名</th>
                <th className="p-3 text-right rounded-tr-lg">件数</th>
              </tr>
            </thead>
            <tbody>
              {occRows.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※3,600件の求人に付いている職種名を当サイトが数えました。1つの求人に複数の職種が付くため、件数は重複を含みます。</p>
        <p className="mb-10">職種名で最も多いのは「施工管理（建築・設備）」の464件で、「工業製品営業」352件、「店長・販売スタッフ・調理スタッフ」256件、「コンシューマ向け製品営業」240件が続きます。「プログラマ・システムエンジニア（制御・組み込み）」は87件で、そのうち13件の勤務地が安芸郡府中町でした。求人を出している1,251社のうち、1件だけの会社は586社で、最も多い1社は97件（2.7%）、上位10社の求人は469件（13.0%）です。</p>

        <h2>広島県の求人に付いている条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人に付いている条件</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {tagRows.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される条件を、当サイトが3,600件すべてで数えました。条件が表示されていない求人にも、制度がある場合があります。</p>
        <p className="mb-10">「勤務地限定」が付いた求人は1,734件（48.2%）、「残業月20時間以下」は1,464件（40.7%）でした。<strong>地元で転勤のない仕事を探す場合は、エージェントに「勤務地限定の求人を中心に」と伝える</strong>と探しやすくなります。「業界未経験歓迎」は44.0%の求人に付いていますが、職種の経験が不要という意味とは限りません。</p>

        <h2>広島県の有効求人倍率（令和8年11月）</h2>
        <p className="mb-10">厚生労働省の一般職業紹介状況（令和8年11月分）によると、広島県の有効求人倍率（季節調整値）は、<strong>勤務地で集計した就業地別が1.30倍</strong>、求人を受け付けたハローワークの所在地で集計した受理地別が1.32倍でした。全国の1.20倍を上回り、就業地別では隣の岡山県1.33倍・山口県1.41倍をやや下回っています。ハローワークの統計のため、転職エージェントの求人とは対象が異なります。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>働きたい市町</strong>：求人の6割が広島市のため、福山市・東広島市・呉市などを希望する場合は、市町の名前を具体的に伝えます。</li>
          <li><strong>県外の勤務の可否</strong>：一覧の勤務地が東京都・山口県・岡山県などから始まる求人も含まれます。県外への転勤や通勤を受け入れるかを先に伝えます。</li>
          <li><strong>年収の下限</strong>：下限の中央値は400万円で、第二新卒歓迎や未経験の求人では下回ります。受け入れられる下限を伝えると、紹介の精度が上がります。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((x) => (
            <details key={x.q} className="faq-item">
              <summary>{x.q}</summary>
              <div className="faq-answer">{x.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/chiba-agent/" className={link}>千葉の転職エージェント</Link></li>
          <li><Link href="/knowledge/tochigi-agent/" className={link}>栃木の転職エージェント</Link></li>
          <li><Link href="/area/osaka/" className={link}>大阪でおすすめの転職エージェント</Link></li>
          <li><Link href="/area/fukuoka/" className={link}>福岡でおすすめの転職エージェント</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントはどんな転職エージェント？</Link></li>
          <li><Link href="/review/recruit-agent/" className={link}>リクルートエージェントはどんな転職エージェント？</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人の件数と内訳、有効求人倍率は2027年1月2日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
