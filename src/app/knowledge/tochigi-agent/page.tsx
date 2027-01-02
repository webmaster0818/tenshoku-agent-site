import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tochigi-agent/" },
  title: "栃木の転職エージェント｜栃木県の公開求人2,361件を集計、機械・電気の設計系が22.4%・芳賀町が20.5%【2027年1月】",
  description:
    "栃木県で転職エージェントを使う前に確認したい求人の状況を、2027年1月2日に公式サイトと厚生労働省の統計で確認しました。マイナビ転職エージェントの栃木県の公開求人2,361件を、市町・職種・年収・条件で集計しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "栃木の転職エージェント：栃木県の公開求人2,361件の年収と勤務地の内訳",
    description: "栃木県の公開求人2,361件を当サイトが集計し、市町別の件数、設計系の職種の割合、年収の中央値を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const cards = [
  { v: "2,361件", l: "マイナビ転職エージェントの栃木県の公開求人" },
  { v: "400万〜644万円", l: "求人の年収の下限・上限の中央値（1,436件）" },
  { v: "22.4%", l: "機械・電気の設計・開発系の職種が付いた求人" },
  { v: "1.20倍", l: "栃木県の有効求人倍率（令和8年11月・就業地別）" },
];

const faqData = [
  {
    q: "栃木県の求人を扱う転職エージェントの求人数はどのくらいですか？",
    a: "2027年1月2日に公式サイトで確認したところ、マイナビ転職エージェントの勤務地「栃木県」は公開求人2,361件（681社）・非公開求人537件でした。リクルートエージェントの勤務地「栃木県」の一覧は「902件以上」と表示されています。2社の件数は数え方が異なるため、単純には比べられません。",
  },
  {
    q: "栃木県の求人の年収はどのくらいですか？",
    a: "マイナビ転職エージェントの栃木県の公開求人のうち、年収の下限と上限が表示されていた1,436件では、下限の中央値が400万円、上限の中央値が644万円でした。下限が600万円以上の求人は114件（7.9%）です。求人に提示された金額の幅であり、入社後の年収を示すものではありません。",
  },
  {
    q: "栃木県の求人はどの市町に多いですか？",
    a: "一覧の勤務地が栃木県から始まる1,849件のうち、宇都宮市が728件（39.4%）、芳賀郡芳賀町が379件（20.5%）、小山市が116件、佐野市が106件でした。芳賀町の379件は22社の求人で、上位3社で299件（78.9%）を占めています。",
  },
  {
    q: "栃木県は求人が多い地域ですか？",
    a: "厚生労働省の一般職業紹介状況（令和8年11月分）によると、栃木県の有効求人倍率（季節調整値）は、勤務地で集計した就業地別が1.20倍で全国と同じ水準です。ハローワークの所在地で集計した受理地別は1.09倍でした。どちらもハローワークの統計で、転職エージェントの求人は含みません。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント 栃木県の求人", url: "https://mynavi-agent.jp/jobsearch/ar_09/result.php" },
  { label: "リクルートエージェント 栃木県の転職・求人", url: "https://www.r-agent.com/job_search/area-tochigi/" },
  { label: "厚生労働省「一般職業紹介状況（令和8年11月分）について」", url: "https://www.mhlw.go.jp/stf/newpage_78177.html" },
  { label: "厚生労働省「一般職業紹介状況（令和8年11月分）」報道発表資料 第6表-1・第6表-2", url: "https://www.mhlw.go.jp/content/11602000/001784996.pdf" },
];

const cityRows: [string, string, string][] = [
  ["宇都宮市", "728件", "39.4%"],
  ["芳賀郡芳賀町", "379件", "20.5%"],
  ["小山市", "116件", "6.3%"],
  ["佐野市", "106件", "5.7%"],
  ["足利市", "68件", "3.7%"],
  ["鹿沼市", "62件", "3.4%"],
  ["栃木市", "59件", "3.2%"],
  ["下野市", "46件", "2.5%"],
  ["那須塩原市", "42件", "2.3%"],
];

const incomeRows: [string, string, string, string][] = [
  ["栃木県の公開求人すべて", "1,436件", "400万円", "644万円"],
  ["　うち一覧の勤務地が栃木県から始まる求人", "1,128件", "400万円", "636万円"],
  ["　うち一覧の勤務地が栃木県以外から始まる求人", "308件", "400万円", "700万円"],
  ["　うち機械・電気の設計・開発系の職種", "345件", "400万円", "650万円"],
  ["　うち在宅ワーク・リモートワーク（制度あり）", "349件", "450万円", "750万円"],
  ["　うち第二新卒歓迎", "664件", "367万円", "600万円"],
  ["　うち求人名に「未経験」を含む求人", "337件", "370万円", "523万円"],
];

const occRows: [string, string][] = [
  ["店長・販売スタッフ・調理スタッフ", "179件"],
  ["工業製品営業", "169件"],
  ["構造設計", "146件"],
  ["施工管理（建築・設備）", "144件"],
  ["部品・要素設計", "128件"],
  ["実験・評価（機械）", "122件"],
  ["駆動・機構設計", "118件"],
  ["マイコン制御", "112件"],
];

const tagRows: [string, string, string][] = [
  ["年間休日120日以上", "1,987件", "84.2%"],
  ["社員数500名以上", "1,478件", "62.6%"],
  ["業界未経験歓迎", "1,153件", "48.8%"],
  ["大手系列企業", "932件", "39.5%"],
  ["第二新卒歓迎", "924件", "39.1%"],
  ["勤務地限定", "795件", "33.7%"],
  ["在宅ワーク・リモートワーク（制度あり）", "727件", "30.8%"],
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "栃木の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            栃木の転職エージェント｜栃木県の公開求人2,361件の勤務地・年収・職種の内訳と、有効求人倍率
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
            栃木県の求人数を公式サイトで確認したところ、<strong>マイナビ転職エージェントの勤務地「栃木県」は公開求人2,361件（ほかに非公開求人537件）</strong>でした。2,361件をすべて集計すると、年収の中央値は下限400万円・上限644万円です。<strong>構造設計・部品設計・マイコン制御など機械・電気の設計・開発系の職種が付いた求人が22.4%</strong>を占め、勤務地は宇都宮市に次いで芳賀郡芳賀町が20.5%と多くなっています。栃木県の有効求人倍率（令和8年11月・就業地別）は1.20倍で、全国と同じ水準です。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月2日に各社の公式サイトで確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>栃木県の求人を扱う転職エージェントの求人数</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className="p-3 text-right whitespace-nowrap">2,361件</td><td className="p-3">勤務地「栃木県」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/ar_09/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。681社。別に非公開求人537件と表示</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link></td><td className="p-3 text-right whitespace-nowrap">902件以上</td><td className="p-3">勤務地「栃木県」の求人一覧の表示（<a href="https://www.r-agent.com/job_search/area-tochigi/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。「件以上」の表示のため、実際の件数はこれより多い可能性があります</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※2027年1月2日に、職種などを指定せずに確認した件数です。2社は数え方が異なるため、件数は単純には比べられません。</p>
        <p className="mb-10">栃木県の求人は、<strong>少数の会社の求人が大きな割合を占めている</strong>点に注意が必要です。2,361件を出している681社のうち、最も多い1社が173件（7.3%）、上位10社で555件（23.5%）を占め、求人が1件だけの会社は324社でした。エージェントには、職種だけでなく<strong>会社の規模や業種の希望</strong>も伝えると、紹介の幅を調整しやすくなります。ほかの転職エージェントの栃木県の求人数は、今回は確認できていません。</p>

        <h2>勤務地：宇都宮市が39.4%、芳賀町が20.5%</h2>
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
        <p className="text-xs text-text-muted mb-4">※一覧の勤務地が栃木県から始まる1,849件に対する割合です。一覧の表示が「宇都宮市、他」のような求人は、最初に表示された市町で数えました。市町の記載がない求人が14件あります。</p>
        <p className="mb-10">芳賀郡芳賀町の379件は22社の求人で、<strong>上位3社で299件（78.9%）</strong>を占めていました。2,361件のうち、一覧の勤務地が栃木県から始まる求人は1,849件（78.3%）で、残りの512件（21.7%）は「東京都」（217件）、「東京都、他」（99件）、「埼玉県」（50件）、「神奈川県」（37件）などから始まる表示です。複数の勤務地を持つ求人などが含まれると考えられるため、<strong>栃木県内で働けるかどうかは求人ごとに確認が必要</strong>です。</p>

        <h2>求人に付いている職種：設計・開発系が22.4%</h2>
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
        <p className="text-xs text-text-muted mb-4">※2,361件の求人に付いている職種名を当サイトが数えました。1つの求人に複数の職種が付くため、件数は重複を含みます。「機械・電気の設計・開発系」は、構造設計・部品・要素設計・実験・評価（機械）・駆動・機構設計・マイコン制御・筐体設計・通信・ネットワーク制御・CAE・プログラマ・システムエンジニア（制御・組み込み）のいずれかが付いた求人を当サイトがまとめたものです。</p>
        <p className="mb-10">機械・電気の設計・開発系の職種が付いた求人は529件（22.4%）で、そのうち206件の勤務地が芳賀郡芳賀町でした。年収の中央値は下限400万円・上限650万円で、全体とほぼ同じ水準です。設計・開発の経験がある場合は、<strong>担当してきた部品や工程、使ってきたCADや解析ツールを具体的に伝える</strong>と、紹介される求人が絞り込まれます。</p>

        <h2>栃木県の求人の年収：中央値は400万〜644万円</h2>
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
        <p className="text-xs text-text-muted mb-4">※2,361件のうち、年収の下限と上限が一覧に表示されていた1,436件（60.8%）の集計です。「年齢、経験、能力を考慮のうえ」などと記載された853件や、月収で記載された求人は含みません。求人に提示された金額の幅であり、入社後の年収を示すものではありません。</p>
        <p className="mb-10">年収の下限が400万円未満の求人は598件（1,436件の41.6%）、下限が600万円以上の求人は114件（7.9%）、上限が1,000万円以上の求人は107件（7.5%）でした。<strong>在宅ワーク・リモートワークの制度がある求人は、下限の中央値が450万円・上限が750万円</strong>で、全体より高くなっています。「第二新卒歓迎」の求人は下限の中央値が367万円でした。</p>

        <h2>栃木県の求人に付いている条件</h2>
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
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される条件を、当サイトが2,361件すべてで数えました。条件が表示されていない求人にも、制度がある場合があります。</p>
        <p className="mb-10">「社員数500名以上」が付いた求人は1,478件（62.6%）、「大手系列企業」は932件（39.5%）でした。一方、「勤務地限定」は795件（33.7%）です。<strong>転勤を避けたい場合は、勤務地限定の求人を中心に紹介してほしいと伝える</strong>と探しやすくなります。「業界未経験歓迎」は48.8%の求人に付いていますが、職種の経験が不要という意味とは限りません。</p>

        <h2>栃木県の有効求人倍率（令和8年11月）</h2>
        <p className="mb-10">厚生労働省の一般職業紹介状況（令和8年11月分）によると、栃木県の有効求人倍率（季節調整値）は、<strong>勤務地で集計した就業地別が1.20倍</strong>で全国と同じ水準でした。隣の群馬県1.43倍・茨城県1.40倍を下回り、前月より0.03ポイント低下しています。求人を受け付けたハローワークの所在地で集計した受理地別は1.09倍です。ハローワークの統計のため、転職エージェントの求人とは対象が異なります。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>働きたい市町と通勤手段</strong>：宇都宮市と芳賀町に求人が集まっています。車通勤の可否や、県外（東京都・埼玉県など）への通勤を含めるかを伝えます。</li>
          <li><strong>設計・開発の経験の中身</strong>：設計・開発系の求人が約2割を占めるため、担当した製品・工程・ツールを具体的に伝えると紹介の精度が上がります。</li>
          <li><strong>会社の希望</strong>：少数の会社の求人が多く含まれるため、同じ会社の求人ばかりにならないよう、業種や規模の希望を伝えておきます。</li>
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
          <li><Link href="/knowledge/hiroshima-agent/" className={link}>広島の転職エージェント</Link></li>
          <li><Link href="/area/tokyo/" className={link}>東京でおすすめの転職エージェント</Link></li>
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
