import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/chiba-agent/" },
  title: "千葉の転職エージェント｜千葉県の公開求人4,616件を集計、年収の中央値は400万〜640万円・有効求人倍率1.31倍【2027年1月】",
  description:
    "千葉県で転職エージェントを使う前に確認したい求人の状況を、2027年1月2日に公式サイトと厚生労働省の統計で確認しました。マイナビ転職エージェントの千葉県の公開求人4,616件を、市・職種・年収・条件で集計しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "千葉の転職エージェント：千葉県の公開求人4,616件の年収と勤務地の内訳",
    description: "千葉県の公開求人4,616件を当サイトが集計し、市別の件数、年収の中央値、東京都が勤務地に表示される求人の割合を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const cards = [
  { v: "4,616件", l: "マイナビ転職エージェントの千葉県の公開求人" },
  { v: "400万〜640万円", l: "求人の年収の下限・上限の中央値（2,881件）" },
  { v: "1.31倍", l: "千葉県の有効求人倍率（令和8年11月・就業地別）" },
  { v: "24.9%", l: "一覧の勤務地が千葉県以外から始まる求人" },
];

const faqData = [
  {
    q: "千葉県の求人を扱う転職エージェントの求人数はどのくらいですか？",
    a: "2027年1月2日に公式サイトで確認したところ、マイナビ転職エージェントの勤務地「千葉県」は公開求人4,616件（1,447社）・非公開求人1,015件でした。リクルートエージェントの勤務地「千葉県」の一覧は「919件以上」と表示されています。2社の件数は数え方が異なるため、単純には比べられません。",
  },
  {
    q: "千葉県の求人の年収はどのくらいですか？",
    a: "マイナビ転職エージェントの千葉県の公開求人のうち、年収の下限と上限が表示されていた2,881件では、下限の中央値が400万円、上限の中央値が640万円でした。下限が600万円以上の求人は322件（11.2%）です。求人に提示された金額の幅であり、入社後の年収を示すものではありません。",
  },
  {
    q: "千葉県の求人の勤務地はどこが多いですか？",
    a: "一覧の勤務地が千葉県から始まる3,467件のうち、千葉市（区を含む）が1,291件で最も多く、船橋市268件、市原市236件、市川市187件、柏市178件が続きます。残りの1,149件（24.9%）は、一覧の勤務地の表示が東京都や神奈川県から始まる求人でした。",
  },
  {
    q: "千葉県は求人が多い地域ですか？",
    a: "厚生労働省の一般職業紹介状況（令和8年11月分）によると、千葉県の有効求人倍率（季節調整値）は、勤務地で集計した就業地別が1.31倍で全国の1.20倍を上回っています。ハローワークの所在地で集計した受理地別は1.03倍です。どちらもハローワークの統計で、転職エージェントの求人は含みません。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント 千葉県の求人", url: "https://mynavi-agent.jp/jobsearch/ar_12/result.php" },
  { label: "リクルートエージェント 千葉県の転職・求人", url: "https://www.r-agent.com/job_search/area-chiba/" },
  { label: "厚生労働省「一般職業紹介状況（令和8年11月分）について」", url: "https://www.mhlw.go.jp/stf/newpage_78177.html" },
  { label: "厚生労働省「一般職業紹介状況（令和8年11月分）」報道発表資料 第6表-1・第6表-2", url: "https://www.mhlw.go.jp/content/11602000/001784996.pdf" },
];

const cityRows: [string, string, string][] = [
  ["千葉市（区を含む）", "1,291件", "37.2%"],
  ["船橋市", "268件", "7.7%"],
  ["市原市", "236件", "6.8%"],
  ["市川市", "187件", "5.4%"],
  ["柏市", "178件", "5.1%"],
  ["八千代市", "107件", "3.1%"],
  ["松戸市", "95件", "2.7%"],
  ["浦安市", "90件", "2.6%"],
  ["成田市", "88件", "2.5%"],
  ["佐倉市", "82件", "2.4%"],
];

const incomeRows: [string, string, string, string][] = [
  ["千葉県の公開求人すべて", "2,881件", "400万円", "640万円"],
  ["　うち一覧の勤務地が千葉県から始まる求人", "2,120件", "400万円", "600万円"],
  ["　うち一覧の勤務地が千葉県以外から始まる求人", "761件", "420万円", "700万円"],
  ["　うち在宅ワーク・リモートワーク（制度あり）", "828件", "500万円", "800万円"],
  ["　うち第二新卒歓迎", "1,288件", "400万円", "600万円"],
  ["　うち管理職・マネージャー", "90件", "500万円", "750万円"],
  ["　うち求人名に「未経験」を含む求人", "640件", "370万円", "525.5万円"],
];

const occRows: [string, string][] = [
  ["施工管理（建築・設備）", "497件"],
  ["店長・販売スタッフ・調理スタッフ", "491件"],
  ["設備保全・メンテナンス", "345件"],
  ["不動産営業・不動産仲介", "338件"],
  ["工業製品営業", "286件"],
  ["プログラマ・システムエンジニア（オープン・WEB）", "278件"],
  ["サービスエンジニア", "210件"],
  ["コンシューマ向け製品営業", "193件"],
];

const tagRows: [string, string, string][] = [
  ["年間休日120日以上", "3,768件", "81.6%"],
  ["業界未経験歓迎", "2,280件", "49.4%"],
  ["第二新卒歓迎", "2,035件", "44.1%"],
  ["勤務地限定", "1,855件", "40.2%"],
  ["残業月20時間以下", "1,608件", "34.8%"],
  ["在宅ワーク・リモートワーク（制度あり）", "1,108件", "24.0%"],
  ["公開・上場企業", "753件", "16.3%"],
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "千葉の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            千葉の転職エージェント｜千葉県の公開求人4,616件の勤務地・年収・職種の内訳と、有効求人倍率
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
            千葉県の求人数を公式サイトで確認したところ、<strong>マイナビ転職エージェントの勤務地「千葉県」は公開求人4,616件（ほかに非公開求人1,015件）</strong>でした。4,616件をすべて集計すると、年収の中央値は下限400万円・上限640万円で、勤務地は千葉市が最も多く、<strong>4件に1件（24.9%）は一覧の勤務地が東京都などから始まる求人</strong>です。千葉県の有効求人倍率（令和8年11月・就業地別）は1.31倍で、全国の1.20倍を上回っています。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月2日に各社の公式サイトで確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>千葉県の求人を扱う転職エージェントの求人数</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className="p-3 text-right whitespace-nowrap">4,616件</td><td className="p-3">勤務地「千葉県」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/ar_12/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。1,447社。別に非公開求人1,015件と表示</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link></td><td className="p-3 text-right whitespace-nowrap">919件以上</td><td className="p-3">勤務地「千葉県」の求人一覧の表示（<a href="https://www.r-agent.com/job_search/area-chiba/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。「件以上」の表示のため、実際の件数はこれより多い可能性があります</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※2027年1月2日に、職種などを指定せずに確認した件数です。2社は数え方が異なるため、件数は単純には比べられません。</p>
        <p className="mb-10">転職エージェントに登録するときは、<strong>「千葉県内で働きたい」のか「千葉県から東京都へ通勤してもよい」のかを最初に伝える</strong>と、紹介される求人の範囲が変わります。下で紹介するとおり、千葉県の条件で出てくる求人にも、一覧の勤務地が東京都から始まる求人が多く含まれるためです。ほかの転職エージェントの千葉県の求人数は、今回は確認できていません。</p>

        <h2>勤務地：千葉市が37.2%、4件に1件は東京都などから始まる求人</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">一覧の勤務地（市）</th>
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
        <p className="text-xs text-text-muted mb-4">※一覧の勤務地が千葉県から始まる3,467件に対する割合です。一覧の表示が「千葉市中央区、他」のような求人は、最初に表示された市で数えました。市の記載がない求人が31件あります。</p>
        <p className="mb-10">4,616件のうち、一覧の勤務地が千葉県から始まる求人は3,467件（75.1%）で、残りの1,149件（24.9%）は「東京都」（879件）、「東京都、他」（228件）、「神奈川県」（36件）などから始まる表示でした。複数の勤務地を持つ求人などが含まれると考えられますが、<strong>千葉県内で働けるかどうかは求人ごとに確認が必要</strong>です。一覧の勤務地が千葉県以外から始まる求人は、年収の上限の中央値が700万円で、千葉県から始まる求人の600万円より100万円高くなっていました。千葉県の平均年収の統計は、<Link href="/knowledge/chiba-heikin-nenshu/" className={link}>千葉県の平均年収</Link>で紹介しています。</p>

        <h2>千葉県の求人の年収：中央値は400万〜640万円</h2>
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
        <p className="text-xs text-text-muted mb-4">※4,616件のうち、年収の下限と上限が一覧に表示されていた2,881件（62.4%）の集計です。「年齢、経験、能力を考慮のうえ」などと記載された1,590件や、月収で記載された求人は含みません。求人に提示された金額の幅であり、入社後の年収を示すものではありません。</p>
        <p className="mb-10">年収の下限が400万円未満の求人は1,014件（2,881件の35.2%）、下限が600万円以上の求人は322件（11.2%）、上限が1,000万円以上の求人は327件（11.4%）でした。<strong>在宅ワーク・リモートワークの制度がある求人は、上限の中央値が800万円</strong>と全体より160万円高く、求人名に「未経験」を含む求人は上限の中央値が525.5万円でした。</p>

        <h2>求人に付いている職種：施工管理と販売・サービスが多い</h2>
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
        <p className="text-xs text-text-muted mb-4">※4,616件の求人に付いている職種名を当サイトが数えました。1つの求人に複数の職種が付くため、件数は重複を含みます。</p>
        <p className="mb-10">職種名で最も多いのは「施工管理（建築・設備）」の497件で、「店長・販売スタッフ・調理スタッフ」491件、「設備保全・メンテナンス」345件、「不動産営業・不動産仲介」338件が続きます。「設備保全・メンテナンス」の345件では、千葉市（72件）に次いで市原市（31件）が多く、全体の順位（船橋市が2番目）とは異なっていました。求人を出している1,447社のうち、1件だけの会社は676社で、上位10社の求人は513件（11.1%）です。</p>

        <h2>千葉県の求人に付いている条件</h2>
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
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される条件を、当サイトが4,616件すべてで数えました。条件が表示されていない求人にも、制度がある場合があります。</p>
        <p className="mb-10">「勤務地限定」が付いた求人は1,855件（40.2%）でした。<strong>転勤を避けたい場合は、エージェントに「勤務地限定の求人を中心に」と伝える</strong>と探しやすくなります。「業界未経験歓迎」は49.4%、「第二新卒歓迎」は44.1%の求人に付いていますが、職種の経験が不要という意味とは限りません。</p>

        <h2>千葉県の有効求人倍率（令和8年11月）</h2>
        <p className="mb-10">厚生労働省の一般職業紹介状況（令和8年11月分）によると、千葉県の有効求人倍率（季節調整値）は、<strong>勤務地で集計した就業地別が1.31倍</strong>で、全国の1.20倍、東京都の1.06倍、埼玉県の1.12倍を上回っています。一方、求人を受け付けたハローワークの所在地で集計した受理地別は1.03倍です。就業地別は求人の勤務地で、受理地別は求人を受け付けたハローワークの所在地で数えるため、他の都道府県のハローワークで受け付けた千葉県勤務の求人は、就業地別にだけ千葉県の求人として数えられます。ハローワークの統計のため、転職エージェントの求人とは対象が異なります。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>通勤できる範囲</strong>：千葉県内だけか、東京都心への通勤も含めるかで、紹介される求人が大きく変わります。路線や通勤時間の上限もあわせて伝えます。</li>
          <li><strong>転勤の可否</strong>：勤務地限定の求人は全体の約4割です。転勤を避けたい場合は、最初に伝えておきます。</li>
          <li><strong>在宅勤務の希望</strong>：在宅勤務の制度がある求人は約4件に1件で、年収の上限の中央値も高めでした。出社の頻度の希望を伝えると、紹介の精度が上がります。</li>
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
          <li><Link href="/knowledge/chiba-heikin-nenshu/" className={link}>千葉県の平均年収</Link></li>
          <li><Link href="/area/tokyo/" className={link}>東京でおすすめの転職エージェント</Link></li>
          <li><Link href="/knowledge/tochigi-agent/" className={link}>栃木の転職エージェント</Link></li>
          <li><Link href="/knowledge/hiroshima-agent/" className={link}>広島の転職エージェント</Link></li>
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
