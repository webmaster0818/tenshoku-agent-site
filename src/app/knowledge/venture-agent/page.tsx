import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/venture-agent/" },
  title: "ベンチャー企業の転職エージェント｜「IPOをめざすベンチャー企業」の公開求人2,965件を集計、年収の中央値は500万〜800万円【2027年1月】",
  description:
    "ベンチャー企業の求人を扱う転職サービスの求人数を、2027年1月2日に公式サイトで確認しました。マイナビ転職エージェントの「IPOをめざすベンチャー企業」の公開求人2,965件を、職種・年収・勤務地・条件で集計し、東証の新規上場の件数も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ベンチャー企業の転職エージェント：公開求人2,965件の年収と職種の内訳",
    description: "「IPOをめざすベンチャー企業」の公開求人2,965件を当サイトが集計し、職種別の件数、年収の中央値、勤務地の割合を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const cards = [
  { v: "2,965件", l: "マイナビ転職エージェントの「IPOをめざすベンチャー企業」の公開求人" },
  { v: "466社", l: "2,965件を出している会社の数" },
  { v: "500万〜800万円", l: "求人の年収の下限・上限の中央値（2,282件）" },
  { v: "65.9%", l: "勤務地が東京都の求人" },
];

const faqData = [
  {
    q: "ベンチャー企業の求人を探せる転職エージェントはありますか？",
    a: "2027年1月2日に公式サイトで確認したところ、マイナビ転職エージェントでは「IPOをめざすベンチャー企業」の条件で公開求人2,965件・非公開求人371件が表示されました。スタートアップ専門の転職サイトのスタクラ（旧アマテラス）は、掲載求人総数2,318件です。前者は転職エージェントの紹介、後者は自分で探して応募する形式で、仕組みが異なります。",
  },
  {
    q: "ベンチャー企業の求人の年収はどのくらいですか？",
    a: "マイナビ転職エージェントの「IPOをめざすベンチャー企業」の公開求人のうち、年収の下限と上限が表示されていた2,282件では、下限の中央値が500万円、上限の中央値が800万円でした。上限が1,000万円以上の求人は853件（37.4%）です。求人に提示された金額の幅であり、入社後の年収を示すものではありません。",
  },
  {
    q: "未経験でもベンチャー企業に転職できますか？",
    a: "2,965件のうち「業界未経験歓迎」が付いた求人は1,730件（58.3%）、「第二新卒歓迎」は1,165件（39.3%）でした。ただし「業界未経験歓迎」は別の業界からの応募を歓迎する表示で、職種の経験が不要という意味とは限りません。求人名に「未経験」を含む求人は480件で、年収の中央値は下限400万円・上限600万円と全体より低くなっています。",
  },
  {
    q: "「IPOをめざすベンチャー企業」の求人は、すべて設立間もない会社ですか？",
    a: "いいえ。2,965件のうち「公開・上場企業」が付いた求人が181件、「大手系列企業」が346件、「社員数500名以上」が798件ありました。最も求人が多い会社は1社で276件（9.3%）を出しています。会社の規模や成長段階には幅があるため、応募前に資金調達の状況や社員数をエージェントに確認してください。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント IPOをめざすベンチャー企業の求人", url: "https://mynavi-agent.jp/jobsearch/pp_0102/result.php" },
  { label: "スタクラ 求人一覧", url: "https://startupclass.co.jp/online/jobs/" },
  { label: "日本取引所グループ 最近のIPOの状況", url: "https://www.jpx.co.jp/equities/listing-on-tse/new/basic/04.html" },
  { label: "日本取引所グループ 新規上場会社情報", url: "https://www.jpx.co.jp/listing/stocks/new/index.html" },
];

const groupRows: [string, string, string, string, string][] = [
  ["営業（法人営業・個人営業・インサイドセールスなど）", "932件", "31.4%", "450万円", "700万円"],
  ["ITエンジニア・プロジェクトマネージャー", "627件", "21.1%", "504万円", "1,000万円"],
  ["企画・マーケティング", "533件", "18.0%", "501万円", "900万円"],
  ["コンサルタント", "342件", "11.5%", "570万円", "1,000万円"],
  ["管理部門（経理・人事・採用・法務など）", "290件", "9.8%", "500万円", "720万円"],
];

const incomeRows: [string, string, string, string][] = [
  ["「IPOをめざすベンチャー企業」の公開求人すべて", "2,282件", "500万円", "800万円"],
  ["　うち第二新卒歓迎の求人", "886件", "420万円", "726.5万円"],
  ["　うち業界未経験歓迎の求人", "1,274件", "450万円", "706万円"],
  ["　うち管理職・マネージャーの求人", "223件", "600万円", "1,000万円"],
  ["　うち求人名に「責任者」を含む求人", "62件", "728万円", "1,200万円"],
  ["　うち勤務地が東京都", "1,511件", "500万円", "850万円"],
  ["　うち勤務地が東京都以外", "771件", "450万円", "700万円"],
];

const tagRows: [string, string, string][] = [
  ["年間休日120日以上", "2,800件", "94.4%"],
  ["在宅ワーク・リモートワーク（制度あり）", "1,765件", "59.5%"],
  ["業界未経験歓迎", "1,730件", "58.3%"],
  ["フレックス出勤・時差出勤（制度あり）", "1,395件", "47.0%"],
  ["第二新卒歓迎", "1,165件", "39.3%"],
  ["社員数500名以上", "798件", "26.9%"],
  ["大手系列企業", "346件", "11.7%"],
  ["公開・上場企業", "181件", "6.1%"],
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ベンチャー企業の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ベンチャー企業の転職エージェント｜求人数の比較と、「IPOをめざすベンチャー企業」の公開求人2,965件の年収・職種の内訳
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
            ベンチャー企業の求人数を公式サイトで確認したところ、<strong>マイナビ転職エージェントの「IPOをめざすベンチャー企業」は公開求人2,965件（ほかに非公開求人371件）、スタートアップ専門の転職サイトのスタクラは掲載求人2,318件</strong>でした。マイナビ転職エージェントの2,965件をすべて集計すると、年収の中央値は下限500万円・上限800万円で、営業職が31.4%、ITエンジニア・プロジェクトマネージャーが21.1%を占めます。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月2日に各社の公式サイトで確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>ベンチャー企業の求人を扱う転職サービスの求人数</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className="p-3 text-right whitespace-nowrap">2,965件</td><td className="p-3">条件「IPOをめざすベンチャー企業」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/pp_0102/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。転職エージェントが求人を紹介する形式。別に非公開求人371件と表示</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/startupclass/" className={link}>スタクラ（旧アマテラス）</Link></td><td className="p-3 text-right whitespace-nowrap">2,318件</td><td className="p-3">求人一覧の「掲載求人総数」（<a href="https://startupclass.co.jp/online/jobs/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。スタートアップの求人だけを掲載する転職サイトで、業務委託（副業）の求人も含む</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※2027年1月2日に、勤務地などを指定せずに確認した件数です。「ベンチャー企業」の範囲は各社の基準によるもので、2社の件数は単純には比べられません。</p>
        <p className="mb-10">転職エージェントを使う場合は、担当者に<strong>「ベンチャー企業を中心に紹介してほしい」と伝えたうえで、会社の成長段階（設立年・社員数・上場の予定）の希望もあわせて伝える</strong>と、紹介される求人が絞り込まれます。スタートアップの求人を自分で幅広く見たい場合は、専門の転職サイトと併用する方法があります。ほかの転職エージェントのベンチャー企業の求人数は、今回は確認できていません。</p>

        <h2>公開求人2,965件の内訳：営業が31.4%、ITエンジニアが21.1%</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人に付いている職種</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right">割合</th>
                <th className="p-3 text-right">年収 下限の中央値</th>
                <th className="p-3 text-right rounded-tr-lg">年収 上限の中央値</th>
              </tr>
            </thead>
            <tbody>
              {groupRows.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[3]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの「IPOをめざすベンチャー企業」の公開求人2,965件（466社）を、2027年1月2日に当サイトがすべて集計しました。求人に付いている職種名を当サイトが5つに分けています。1つの求人に複数の職種が付くため、件数は重複を含みます。年収の中央値は、年収の下限と上限が表示されていた求人の集計です。</p>
        <p className="mb-10">職種名で最も多いのは「IT営業（法人営業）」の329件で、「プログラマ・システムエンジニア（オープン・WEB）」250件、「人材営業（法人営業）」201件、「カスタマーサクセス」196件が続きます。年収の上限の中央値は、ITエンジニア・プロジェクトマネージャーとコンサルタントが1,000万円で、営業の700万円を上回っていました。</p>

        <h2>求人を出している会社：1社で9.3%、上位10社で26.6%</h2>
        <p className="mb-10">2,965件を出している466社のうち、求人が1件だけの会社は172社、5件以上の会社は148社でした。最も多い1社は276件（9.3%）で、そのうち182件の勤務地が北海道です。北海道の求人が193件と多いのはこのためです。上位10社で790件（26.6%）を占めるため、<strong>求人数の多さは、紹介される会社の数の多さと同じではありません</strong>。なお、最も多い1社を除いた2,689件でも、年収の中央値は下限500万円・上限800万円で変わりませんでした。</p>

        <h2>ベンチャー企業の求人の年収：中央値は500万〜800万円</h2>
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
        <p className="text-xs text-text-muted mb-4">※同じ2,965件のうち、年収の下限と上限が一覧に表示されていた2,282件（77.0%）の集計です。「年齢、経験、能力を考慮のうえ」などと記載された求人や、月収で記載された求人は含みません。求人に提示された金額の幅であり、入社後の年収を示すものではありません。</p>
        <p className="mb-10">年収の下限が600万円以上の求人は795件（2,282件の34.8%）、上限が1,000万円以上の求人は853件（37.4%）でした。勤務地は東京都が1,953件と全体の65.9%を占め、大阪府214件、北海道193件、愛知県104件、神奈川県78件、福岡県67件が続きます。東京都以外の求人は、上限の中央値が700万円で東京都より150万円低くなっています。企業規模別の平均年収や休日の統計は、<Link href="/knowledge/venture-shushoku/" className={link}>ベンチャー企業に就職する前に確かめたいこと</Link>で紹介しています。</p>

        <h2>ベンチャー企業の求人に付いている条件</h2>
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
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される条件を、当サイトが2,965件すべてで数えました。条件が表示されていない求人にも、制度がある場合があります。</p>
        <p className="mb-10">「IPOをめざすベンチャー企業」の条件が付いた求人にも、「公開・上場企業」が181件、「大手系列企業」が346件、「社員数500名以上」が798件含まれていました。<strong>「ベンチャー」の表示だけで、設立間もない少人数の会社とは判断できない</strong>ため、応募前に設立年・社員数・資金調達の状況・上場の予定時期をエージェントに確認してください。「業界未経験歓迎」は58.3%の求人に付いていますが、求人名に「未経験」を含む求人（480件）は年収の中央値が下限400万円・上限600万円で、全体より低い水準でした。</p>

        <h2>東証の新規上場の件数（2026年1〜11月）</h2>
        <p className="mb-10">日本取引所グループの「最近のIPOの状況」（2026年12月1日更新）によると、2026年1〜11月に東京証券取引所へ新規上場した会社は、グロース市場26社、スタンダード市場14社、プライム市場0社でした（ほかにプロ投資家向けのTOKYO PRO Market 42社）。上場の時期は会社の計画どおりになるとは限りません。<strong>ストックオプションなど上場を前提にした条件は、上場できなかった場合にどうなるかもあわせて確認する</strong>ことをおすすめします。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>会社の段階の希望</strong>：設立数年の少人数の会社か、上場前後の数百人規模の会社かで、仕事の範囲と安定性が大きく変わります。</li>
          <li><strong>年収の下限</strong>：ベンチャー企業では、入社時の年収を抑えてストックオプションを付ける場合があります。現金で受け取る年収の下限を先に伝えます。</li>
          <li><strong>担当したい範囲</strong>：1つの職種に集中したいか、複数の業務を兼ねてもよいかを伝えると、紹介の精度が上がります。</li>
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
          <li><Link href="/knowledge/venture-shushoku/" className={link}>ベンチャー企業に就職する前に確かめたいこと</Link></li>
          <li><Link href="/review/startupclass/" className={link}>スタクラ（旧アマテラス）はどんな転職サービス？</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントはどんな転職エージェント？</Link></li>
          <li><Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link></li>
          <li><Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人の件数と内訳、新規上場の件数は2027年1月2日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
