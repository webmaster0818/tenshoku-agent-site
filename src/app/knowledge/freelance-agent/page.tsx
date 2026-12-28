import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/freelance-agent/" },
  title: "ITフリーランスエージェントおすすめ5社を公式データで比較｜案件数・支払サイト・マージン公開の有無【2026年】",
  description:
    "ITフリーランス向けエージェント5社を、各社の公式サイトに載っている案件数・支払サイト・マージン率の公開状況・リモート案件の比率で比べています。フリーランス新法の60日以内の支払いなど、契約前の確認点も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ITフリーランスエージェントおすすめ5社を公式データで比較",
    description: "案件数・支払サイト・マージン率の公開状況を各社の公式サイトで確認して比べています。",
  },
};

const CHECKED = "2026年11月29日";
const link = "text-teal font-bold hover:underline";

type Agent = {
  name: string;
  company: string;
  jobs: string;
  pay: string;
  margin: string;
  remote: string;
  note: string;
  url: string;
};

const agents: Agent[] = [
  {
    name: "レバテックフリーランス",
    company: "レバテック株式会社",
    jobs: "110,000件以上（2026年3月時点の掲載案件数）",
    pay: "月末締め翌月15日払い（15日サイト）が標準",
    margin: "率は非公開",
    remote: "リモートでの参画率91%以上（2023年4月〜2024年4月・Web・アプリケーションエンジニア・週5稼働）",
    note: "平均年収881万円（2023年5月実績・首都圏のWeb・アプリケーションエンジニア・週5稼働）。取引社数10,000社以上（2023年7月時点）。",
    url: "https://freelance.levtech.jp/",
  },
  {
    name: "Midworks",
    company: "株式会社Branding Engineer",
    jobs: "25,000件以上（2026年3月時点・全国）",
    pay: "20日サイトが標準（案件により異なる）",
    margin: "率は非公開",
    remote: "数値はグラフ画像のみで、当サイトでは読み取りを控えています",
    note: "審査のうえ契約単価の60%を保障する制度あり。福利厚生のパッケージプランは月額30,000円の有料オプション（月額単価から控除）。",
    url: "https://mid-works.com/about",
  },
  {
    name: "PE-BANK",
    company: "株式会社PE-BANK",
    jobs: "「毎月1,000件以上の案件をご紹介」と記載",
    pay: "公式サイトで確認できず",
    margin: "公開：報酬額の10〜15%（報酬の受取回数に応じて分配率85〜90%）",
    remote: "公式サイトで数値を確認できず",
    note: "分配の計算例は「70万円×85%×1.10＝654,500円」。登録者数累計50,000人（2025年時点）。",
    url: "https://pe-bank.jp/",
  },
  {
    name: "ギークスジョブ",
    company: "ギークス株式会社（東証スタンダード 7060）",
    jobs: "公称値の記載なし",
    pay: "公式サイトで確認できず",
    margin: "率は非公開",
    remote: "リモート可能案件83%以上（登録案件から算出・2025年度実績）",
    note: "登録者数24,000人（2026年3月末時点）。福利厚生プログラム「フリノベ」を無料で提供。",
    url: "https://geechs-job.com/about",
  },
  {
    name: "ITプロパートナーズ",
    company: "株式会社Hajimari",
    jobs: "案件一覧の表示は11,151件（2026年11月29日の表示）",
    pay: "公式サイトで確認できず",
    margin: "率は非公開",
    remote: "公式サイトで数値を確認できず",
    note: "週2〜3日の案件の多さを特徴として案内。契約交渉や債権管理の代行を記載。",
    url: "https://itpropartners.com/",
  },
];

const faq = [
  {
    q: "フリーランスエージェントのマージン率は公開されていますか？",
    a: "当サイトが確認した5社のうち、マージン率（手数料）を公式サイトで公開していたのはPE-BANK（報酬額の10〜15%）だけでした。ほかの4社は率を公開していません。契約前の面談で、提示単価が企業との契約金額の何割にあたるかを質問する方法があります。",
  },
  {
    q: "報酬はいつ支払われますか？",
    a: "レバテックフリーランスは月末締め翌月15日払い、Midworksは20日サイトを標準としています。フリーランス・事業者間取引適正化等法では、成果物などを受け取った日から60日以内のできる限り短い期間内に支払期日を定めることになっています（再委託の場合は元委託の支払期日から30日以内）。",
  },
  {
    q: "フリーランスエージェントと案件検索サイトの違いは何ですか？",
    a: "エージェントは担当者が案件を紹介し、契約手続きや単価交渉を行います。フリーランスボードのような案件検索サイトは、複数のエージェントの案件をまとめて検索する場で、提携エージェントからスカウトが届く仕組みです。同サイトはフリーランスに費用は発生しないと記載しています。",
  },
  {
    q: "フリーランスから正社員に戻る場合はどうすればよいですか？",
    a: "正社員に戻る場合は、案件紹介のエージェントではなく、正社員の求人を扱う転職エージェントを使います。フリーランスから正社員へのページで、使い方をまとめています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "レバテックフリーランス 公式サイト（トップ・ヘルプ）", url: "https://freelance.levtech.jp/help/" },
  { label: "Midworks「Midworksについて」・福利厚生", url: "https://mid-works.com/welfare" },
  { label: "PE-BANK 契約・報酬の仕組み", url: "https://pe-bank.jp/service/keiyaku/" },
  { label: "ギークスジョブ「ギークスジョブについて」", url: "https://geechs-job.com/about" },
  { label: "ITプロパートナーズ 案件一覧", url: "https://itpropartners.com/job" },
  { label: "フリーランスボード 公式サイト", url: "https://freelance-board.com/" },
  { label: "公正取引委員会「フリーランス・事業者間取引適正化等法」特設ページ", url: "https://www.jftc.go.jp/freelancelaw_2024/" },
  { label: "公正取引委員会・厚生労働省「フリーランス取引の状況についての実態調査（法施行前の状況調査）」（令和6年10月）", url: "https://www.jftc.go.jp/file/2024flsurvey.pdf" },
  { label: "内閣官房「フリーランス実態調査結果」（令和2年5月）", url: "https://www.cas.go.jp/jp/seisaku/atarashii_sihonsyugi/freelance/dai1/siryou13.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ITフリーランスエージェントの比較" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ITフリーランスエージェントおすすめ5社を公式データで比較
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "5社", l: "公式サイトで比較したエージェント" },
              { v: "1社", l: "マージン率を公開していたエージェント" },
              { v: "60日以内", l: "フリーランス新法の支払期日" },
              { v: "28.1%", l: "60日以内に支払われなかった経験があるフリーランス（法施行前）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ITフリーランス向けのエージェント5社について、<strong>案件数・支払サイト・マージン率の公開状況・リモート案件の比率</strong>を各社の公式サイトで確認しました。
            案件数を重視する場合はレバテックフリーランス（110,000件以上）、手数料の透明性を重視する場合はマージン率を公開しているPE-BANK（報酬額の10〜15%）、週2〜3日の案件を探す場合はITプロパートナーズが比較の起点になります。
            掲載順は順位ではありません。数値の定義と時点は各社で異なるため、表の注記とあわせてご確認ください。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に各社の公式サイトで確認しています。案件数や条件は変わることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。
          </p>
        </div>

        <h2>5社の比較表（公式サイトの記載）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className="p-3 text-left">案件数</th>
                <th className="p-3 text-left">支払サイト</th>
                <th className="p-3 text-left rounded-tr-lg">マージン率</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((a) => (
                <tr key={a.name} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{a.name}</td>
                  <td className="p-3">{a.jobs}</td>
                  <td className="p-3">{a.pay}</td>
                  <td className="p-3">{a.margin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          5社のうち、支払サイトを公式サイトで明記していたのは2社、マージン率を公開していたのは1社でした（当サイト集計）。
          案件数は「掲載案件数」「公開案件数」「毎月の紹介件数」「一覧の表示件数」と数え方が異なるため、単純に比べられない点にご注意ください。
        </p>

        <h2>各社の特徴</h2>
        <div className="space-y-4 mb-10">
          {agents.map((a) => (
            <div key={a.name} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-1">{a.name}</h3>
              <p className="text-xs text-text-muted mb-2">運営：{a.company}</p>
              <ul className="text-sm text-text-secondary leading-relaxed list-disc pl-5 space-y-1">
                <li>リモート：{a.remote}</li>
                <li>{a.note}</li>
              </ul>
              <p className="text-xs text-text-muted mt-2">
                出典：<a href={a.url} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{a.name} 公式サイト</a>（{CHECKED}確認）
              </p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          専門分野に絞ったサービスとして、当サイトでは高単価案件の<Link href="/review/eba-freelance/" className={link}>EBAフリーランス</Link>、セキュリティ分野の<Link href="/review/security-pro/" className={link}>セキュリティプロ・フリーランス</Link>も解説しています。
          複数のエージェントの案件をまとめて探したい場合は、案件検索サイトのフリーランスボード（掲載633,053件・{CHECKED}の表示）を併用する方法もあります。
        </p>

        <h2>契約前に確認したいこと：フリーランス新法と取引の実態</h2>
        <p>
          2024年11月1日に施行されたフリーランス・事業者間取引適正化等法では、発注する事業者に次のような義務があります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">取引条件の明示</td><td className="p-3">業務を委託したら直ちに、書面またはメール・SNSのメッセージなどで、報酬額や支払期日など9つの事項を明示する</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">支払期日</td><td className="p-3">成果物などを受け取った日から60日以内のできる限り短い期間内（再委託は元委託の支払期日から30日以内）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">禁止行為</td><td className="p-3">1か月以上の委託では、受領拒否・報酬の減額など7つの行為を禁止</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">中途解除の予告</td><td className="p-3">6か月以上の委託では、原則として30日前までに予告する</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-4">
          公正取引委員会と厚生労働省が法の施行前に行った実態調査（令和6年10月公表）では、フリーランスの44.6%が取引条件を明示されなかった経験があり、28.1%が60日以内に報酬を支払われなかった経験があると回答しています。
          また、法の内容を「知らない」と答えたフリーランスは76.3%でした。
        </p>
        <p className="mb-10">
          内閣官房のフリーランス実態調査（令和2年）では、取引先とのトラブルを経験したことがある人が37.7%で、その内容は「発注の時点で、報酬や業務の内容などが明示されなかった」が37.0%、「報酬の支払が遅れた・期日に支払われなかった」が28.8%でした。
          エージェントを選ぶ際は、案件数だけでなく、契約書の取り交わし方と支払サイトを事前に確認しておくことをおすすめします。
        </p>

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
          <li><Link href="/type/freelance/" className={link}>フリーランスから正社員へ</Link></li>
          <li><Link href="/knowledge/gaishi-agent/" className={link}>外資系企業に強い転職エージェント</Link></li>
          <li><Link href="/knowledge/ishi-yametai/" className={link}>医者を辞めたいときの選択肢</Link></li>
          <li><Link href="/review/pe-bank/" className={link}>PE-BANKの評判（手数料と公開案件の内訳）</Link></li>
          <li><Link href="/review/eba-freelance/" className={link}>EBAフリーランス</Link></li>
          <li><Link href="/review/midworks/" className={link}>Midworksの新着案件200件の単価と報酬保障の条件</Link></li>
          <li><Link href="/review/findy-freelance/" className={link}>Findy Freelance（公開案件522件の単価・リモート・稼働日数）</Link></li>
          <li><Link href="/review/bizlink/" className={link}>ビズリンク（Bizlinkフリーランス）の公開案件4,347件のリモート比率と単価帯</Link></li>
          <li><Link href="/review/webfree/" className={link}>ウェブフリの評判・料金（Web未経験者向けの有料フリーランス育成スクール）</Link></li>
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
