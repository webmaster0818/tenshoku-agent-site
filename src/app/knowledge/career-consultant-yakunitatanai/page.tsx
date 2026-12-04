import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/career-consultant-yakunitatanai/" },
  title: "キャリアコンサルタントは役に立たない？相談者の89.4%は「役に立った」、社内の相談役が有資格者なのは11.7%【厚生労働省 能力開発基本調査】",
  description:
    "厚生労働省「令和7年度 能力開発基本調査」で、キャリア相談の効果を確認しました。相談した労働者の89.4%が「役に立った」と回答する一方、社内で相談を受ける人がキャリアコンサルタントである割合は11.7%です。国家資格の名称独占・守秘義務も解説しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "キャリアコンサルタントは役に立たない？相談者の89.4%は「役に立った」【厚生労働省調査】",
    description: "能力開発基本調査と職業能力開発促進法にもとづき、キャリア相談の効果と資格の位置づけを解説しています。",
  },
};

const CHECKED = "2026年12月5日";
const link = "text-teal font-bold hover:underline";

// 厚生労働省「令和7年度 能力開発基本調査」個人調査 第16表（5-4）労働者計：キャリアに関する相談が役立ったか・役立った内容（複数回答）
const HELPED = 89.4;
const NOT_HELPED = 10.2;
const HOW = [
  { k: "仕事に対する意識が高まった", v: 44.7 },
  { k: "上司・部下との意思疎通が円滑になった", v: 30.9 },
  { k: "自分の目指すべきキャリアが明確になった", v: 30.2 },
  { k: "自己啓発を行うきっかけになった", v: 26.8 },
  { k: "現在の会社で働き続ける意欲が湧いた", v: 23.2 },
  { k: "適切な職業能力開発の方法がわかった", v: 7.9 },
  { k: "再就職につながった", v: 5.7 },
  { k: "その他", v: 12.4 },
];
// 同 報告書 図97：キャリアに関する主な相談先（3つまで・正社員／正社員以外）
const WHO = [
  { k: "職場の上司・管理者", a: 69.5, b: 58.1 },
  { k: "企業内の人事部", a: 18.2, b: 14.1 },
  { k: "企業外の機関等（再就職支援会社、キャリアコンサルティングサービス機関等）", a: 13.1, b: 12.5 },
  { k: "企業外の独立したキャリアコンサルタント", a: 8.1, b: 4.5 },
  { k: "企業内の人事部以外の組織またはキャリアに関する専門家（キャリアコンサルタント）", a: 7.8, b: 5.1 },
];
// 同 事業所調査 図44：キャリアコンサルティングを行う上での問題点（複数回答・正社員／正社員以外）
const PROBLEM = [
  { k: "キャリアに関する相談を行っても、その効果が見えにくい", a: 42.2, b: 36.7 },
  { k: "労働者からのキャリアに関する相談件数が少ない", a: 41.6, b: 46.3 },
  { k: "キャリアコンサルタント等相談を受けることのできる人材を内部で育成することが難しい", a: 37.1, b: 30.6 },
];

const faq = [
  {
    q: "キャリアコンサルタントに相談しても意味はありませんか？",
    a: `厚生労働省「令和7年度 能力開発基本調査」では、キャリアに関する相談をした労働者の${HELPED}%が「役に立った」、${NOT_HELPED}%が「役に立たなかった」と回答しています。ただし、この相談には職場の上司などへの相談も含まれ、キャリアコンサルタントに限った数値ではありません。`,
  },
  {
    q: "キャリアコンサルタントは国家資格ですか？",
    a: "はい。平成28年4月に国家資格となり、職業能力開発促進法に定められています。試験に合格して厚生労働省の名簿に登録する必要があり、登録は5年ごとに更新しなければ効力を失います（同法第30条の19）。登録者数は87,043名（2026年11月末現在・キャリアコンサルタント登録センター）です。",
  },
  {
    q: "転職エージェントの担当者はキャリアコンサルタントですか？",
    a: "必ずしもそうではありません。職業安定法には、職業紹介の担当者にキャリアコンサルタントの資格を求める規定はありません。キャリアコンサルタントの資格は名称独占で、資格のない人が「キャリアコンサルタント」と名乗ることは禁止されています（職業能力開発促進法第30条の28）。担当者の資格を確認したい場合は、名刺やプロフィールの記載を確認するか、直接たずねることをおすすめします。",
  },
  {
    q: "キャリアコンサルタントに話した内容は会社に伝わりますか？",
    a: "キャリアコンサルタントには守秘義務があり、「その業務に関して知り得た秘密を漏らし、又は盗用してはならない」と定められています（職業能力開発促進法第30条の27第2項）。資格を失った後も同様で、違反には罰則があります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省「令和7年度 能力開発基本調査」調査結果の概要（図37・図44〜46・図96〜99）", url: "https://www.mhlw.go.jp/toukei/list/dl/104-07b.pdf" },
  { label: "e-Stat 令和7年度 能力開発基本調査 個人調査 第16表（キャリアに関する相談の利用経験・役立ったか・役立った内容）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040463785&fileKind=0" },
  { label: "e-Gov法令検索 職業能力開発促進法（第2条第5項・第30条の3・第30条の19・第30条の27・第30条の28）", url: "https://laws.e-gov.go.jp/law/344AC0000000064" },
  { label: "キャリアコンサルタント登録センター（登録者数 2026年11月末現在）", url: "https://www.career-touroku.org/" },
  { label: "厚生労働省「第32回 キャリアコンサルタント試験の結果」", url: "https://www.mhlw.go.jp/content/11800000/001749821.pdf" },
  { label: "厚生労働省「キャリアコンサルタントの名称独占について」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000198324.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "キャリアコンサルタントは役に立たない？" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            キャリアコンサルタントは役に立たない？相談者の89.4%は「役に立った」、社内の相談役が有資格者なのは11.7%
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${HELPED}%`, l: "キャリアに関する相談が「役に立った」" },
              { v: "12.1%", l: "令和6年度にキャリアコンサルティングを受けた労働者" },
              { v: "11.7%", l: "事業所で相談を受けている人がキャリアコンサルタント" },
              { v: "87,043名", l: "キャリアコンサルタントの登録者数（2026年11月末）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年度 能力開発基本調査」では、キャリアに関する相談をした労働者の<strong>{HELPED}%が「役に立った」</strong>と回答しています。
            一方で、令和6年度にキャリアコンサルティングを受けた労働者は12.1%にとどまり、相談のしくみがある事業所でも、相談を受けている人がキャリアコンサルタントである割合は11.7%です。
            「役に立たない」という声の背景には、相談相手の多くが有資格者ではないことや、効果が見えにくいことがあると考えられます。
          </p>
          <p className="text-xs text-text-muted mt-3">
            統計値は{CHECKED}に厚生労働省の報告書とe-Statの統計表で確認しています。当サイトでは出典のない体験談や口コミは掲載していません。
          </p>
        </div>

        <h2>キャリア相談が役に立った人は89.4%、内容は「仕事への意識」が最多</h2>
        <p className="mb-4">
          能力開発基本調査の個人調査では、キャリアに関する相談をした労働者のうち{HELPED}%が「役に立った」、{NOT_HELPED}%が「役に立たなかった」と回答しました。
          役に立った人が挙げた内容（複数回答）は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">役に立った内容</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {HOW.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和7年度 能力開発基本調査 個人調査 第16表（5-4）労働者計。「役に立った内容」は役に立ったと回答した人を100とした割合です。
        </p>
        <p className="mb-10">
          最も多いのは「仕事に対する意識が高まった」で、「再就職につながった」は5.7%です。キャリア相談の効果は、転職先の紹介のような目に見える成果よりも、意識やキャリアの方向性の整理として表れやすいことが分かります。
          転職の成果を期待して相談した場合に「役に立たない」と感じやすいのは、この差によるものと考えられます。
        </p>

        <h2>相談相手の多くは上司で、キャリアコンサルタントは1割未満</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">キャリアに関する主な相談先（3つまで）</th>
                <th className="p-3 text-right">正社員</th>
                <th className="p-3 text-right rounded-tr-lg">正社員以外</th>
              </tr>
            </thead>
            <tbody>
              {WHO.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.a}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.b}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年度 能力開発基本調査」報告書 図97。</p>
        <p className="mb-10">
          キャリアに関する相談先は、正社員・正社員以外とも「職場の上司・管理者」が最も多く、独立したキャリアコンサルタントや企業内のキャリアコンサルタントは1割未満です。
          事業所調査でも、キャリアコンサルティングのしくみがある事業所のうち、相談を受けている人がキャリアコンサルタントであるのは11.7%、「そうではない」は74.0%でした（図45）。
          そのため、「キャリア相談が役に立たなかった」という経験の多くは、有資格者以外への相談である可能性があります。
        </p>

        <h2>企業側も「効果が見えにくい」が最多の課題</h2>
        <p className="mb-4">
          キャリアコンサルティングのしくみを導入している事業所は48.4%で、そのうち問題があるとする事業所は正社員で68.9%、正社員以外で66.3%でした。問題の内訳（複数回答）の上位は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">問題点</th>
                <th className="p-3 text-right">正社員</th>
                <th className="p-3 text-right rounded-tr-lg">正社員以外</th>
              </tr>
            </thead>
            <tbody>
              {PROBLEM.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.a}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.b}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年度 能力開発基本調査」報告書 図37・図43・図44。</p>
        <p className="mb-10">
          企業側でも「相談を行っても、その効果が見えにくい」が最も多い課題です。しくみがない事業所の理由では「労働者からの希望がない」（正社員49.0%）が最多でした（図46）。
          労働者側では、正社員の57.9%がキャリアコンサルタントを利用したいと回答していますが、その多くは「費用を負担することなく」利用できる場合で、「社外で、費用を負担してでも利用したい」は1.9%でした（図99）。
        </p>

        <h2>キャリアコンサルタントの資格で決まっていること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "国家資格・5年ごとの更新", d: "平成28年4月に国家資格となりました。試験に合格し、厚生労働省の名簿に登録した人だけがキャリアコンサルタントです。登録は5年ごとに更新を受けなければ効力を失います（職業能力開発促進法第30条の19）。登録者数は87,043名（2026年11月末現在）です。" },
            { t: "名称独占（業務独占ではない）", d: "「キャリアコンサルタントでない者は、キャリアコンサルタント又はこれに紛らわしい名称を用いてはならない」と定められています（第30条の28）。資格がなくてもキャリア相談そのものは行えるため、相談相手が有資格者かどうかは名乗りで確認する必要があります。" },
            { t: "守秘義務", d: "「その業務に関して知り得た秘密を漏らし、又は盗用してはならない」と定められ、キャリアコンサルタントでなくなった後も同様です（第30条の27第2項）。" },
            { t: "試験の合格率", d: "第32回試験（令和8年7月）の合格率は、学科試験54.8%（受験者3,804人）、実技試験61.7%（受験者4,434人）でした（厚生労働省）。回によって合格率は大きく変わり、第31回は学科80.6%・実技64.6%です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>相談を役立てるために確認したいこと</h2>
        <p className="mb-4">
          統計からは、相談の効果は「意識の変化」や「方向性の整理」として表れやすく、相談相手が有資格者とは限らないことが分かります。相談を役立てるには、次の点を事前に確認することをおすすめします。
        </p>
        <ul className="mb-10 list-disc pl-6 space-y-1">
          <li>相談相手がキャリアコンサルタントの登録者かどうか（名称独占のため、名乗りで確認できます）</li>
          <li>相談の目的が、キャリアの整理か、求人の紹介か（求人の紹介が目的なら転職エージェントの利用が適しています）</li>
          <li>転職エージェントの担当者に資格は求められていないため、担当者の経験や支援内容を確認すること</li>
        </ul>
        <p className="mb-10">
          転職エージェントの担当者に伝えるべき情報は<Link href="/knowledge/agent-briefing/" className={link}>転職エージェントに何をどう伝えるか</Link>、
          エージェントと転職サイトの違いは<Link href="/compare/agent-vs-site/" className={link}>転職エージェントと転職サイトの比較</Link>にまとめています。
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
          <li><Link href="/knowledge/agent-briefing/" className={link}>転職エージェントに何をどう伝えるか</Link></li>
          <li><Link href="/knowledge/agent-urajijo/" className={link}>転職エージェントの裏事情</Link></li>
          <li><Link href="/compare/agent-vs-site/" className={link}>転職エージェントと転職サイトの比較</Link></li>
          <li><Link href="/knowledge/tenshoku-tekisei-kensa/" className={link}>転職の適性検査</Link></li>
          <li><Link href="/knowledge/mikeiken-eigyo-yametoke/" className={link}>未経験で営業はやめとけ？（公的統計で確認）</Link></li>
          <li><Link href="/review/itpropartners/" className={link}>ITプロパートナーズの評判</Link></li>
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
