import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/dai2-shinsotsu-consul/" },
  title: "第二新卒でコンサルに転職できる？大手4社の採用区分を公式採用ページで確認・年収の目安【2026年】",
  description:
    "第二新卒でコンサルティングファームに転職できるかを、アクセンチュア・EY・Strategy&・デロイトの公式採用ページの応募資格で確認しています。賃金構造基本統計調査と有価証券報告書の年収も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "第二新卒でコンサルに転職できる？大手4社の採用区分を確認",
    description: "コンサル大手4社の第二新卒・新卒の応募資格を公式採用ページで比べています。",
  },
};

const CHECKED = "2026年11月29日";
const link = "text-teal font-bold hover:underline";

type Firm = { name: string; rule: string; status: string; quote: string; url: string };
const firms: Firm[] = [
  {
    name: "アクセンチュア",
    rule: "社会人経験4か月以上〜5年未満（第二新卒採用）",
    status: "現在はいずれの職種も募集停止中",
    quote: "「第二新卒採用の対象は、大学・大学院を卒業され、応募日時点で社会人としての経験（インターンは不可）4ヶ月以上～5年未満の方です。」",
    url: "https://www.accenture.com/jp-ja/careers/local/daini",
  },
  {
    name: "EYストラテジー・アンド・コンサルティング",
    rule: "原則社会人3年未満（第二新卒採用）",
    status: "現在は募集停止中",
    quote: "「コンサルタントの経験を問わず、原則社会人3年未満の方を対象に、第二新卒採用として募集します。」",
    url: "https://www.eysc.jp/recruit/new_graduate/entry/",
  },
  {
    name: "Strategy&（PwCの戦略コンサルティング部門）",
    rule: "実務経験者の通年採用に第二新卒を含む",
    status: "通年で採用と記載",
    quote: "「Strategy&では一定の実務経験を積まれた方（第二新卒を含む）の採用を通年で積極的に行っています。」",
    url: "https://www.strategyand.pwc.com/jp/ja/careers/experience-professional.html",
  },
  {
    name: "デロイト トーマツ コンサルティング",
    rule: "就業経験のない既卒は新卒枠。正社員で週24時間相当を12か月以上の経験があればキャリア採用",
    status: "第二新卒の独立した枠の記載なし",
    quote: "「正社員として週24時間相当を12か月以上継続していた経験がある場合は、新卒採用選考の対象外となります。」",
    url: "https://www.deloitte.com/jp/ja/careers/deloitte-tohmatsu-consulting-students.html",
  },
];

// 賃金構造基本統計調査 令和7年（職種）第1表・第5表（千円・年収は所定内×12＋賞与で当サイト計算）
const wage = [
  { k: "その他の経営・金融・保険専門職業従事者", age: 39.4, all: [714.3, 2435.2], a2024: [418.9, 281.6], a2529: [480.0, 461.3] },
  { k: "システムコンサルタント・設計者", age: 38.3, all: [506.8, 2385.2], a2024: [337.4, 357.3], a2529: [388.3, 1226.0] },
];
const yr = (v: number[]) => `約${((v[0] * 12 + v[1]) / 10).toFixed(1)}万円`;

const faq = [
  {
    q: "第二新卒でもコンサルティングファームに転職できますか？",
    a: "当サイトが確認した大手4社のうち、アクセンチュアとEYストラテジー・アンド・コンサルティングは「第二新卒採用」の区分を公式採用ページに設けています（いずれも2026年11月29日時点で募集停止中）。Strategy&は実務経験者の通年採用に第二新卒を含むと記載しています。募集の有無は時期によって変わるため、応募前に各社の採用ページをご確認ください。",
  },
  {
    q: "第二新卒は社会人経験何年までですか？",
    a: "コンサル各社の区分は会社ごとに異なります。アクセンチュアは社会人経験4か月以上〜5年未満（同社の別のページでは4年未満と記載）、EYは原則3年未満としています。デロイト トーマツ コンサルティングは、正社員として週24時間相当を12か月以上働いた人をキャリア採用の対象としています。",
  },
  {
    q: "第二新卒でコンサルに入ると年収はいくらですか？",
    a: "アクセンチュアの第二新卒採用ページでは、標準年収額6,630,000円（個人・法人業績賞与と各種手当を含んだ場合の理論値）、年額基本給4,800,000円と記載されています。他社の第二新卒の年収は、公式採用ページで確認できませんでした。",
  },
  {
    q: "コンサル未経験でも応募できますか？",
    a: "EYは「コンサルタントの経験を問わず」と記載し、アクセンチュアは第二新卒採用を「未経験からコンサルタント・エンジニアへキャリアを築くチャンス」と案内しています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  ...firms.map((f) => ({ label: `${f.name} 公式採用ページ`, url: f.url })),
  { label: "アクセンチュア 採用情報（社会人経験4か月以上4年未満の方は第二新卒に応募と記載）", url: "https://www.accenture.com/jp-ja/careers/explore-careers/area-of-interest/journey-to-accenture" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第5表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "第二新卒でコンサルに転職できるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            第二新卒でコンサルに転職できる？大手4社の採用区分を公式採用ページで確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2社", l: "「第二新卒採用」の区分を設けている会社（4社中）" },
              { v: "3年未満〜5年未満", l: "第二新卒として扱う社会人経験" },
              { v: "663万円", l: "アクセンチュアの第二新卒の標準年収額" },
              { v: "12か月", l: "デロイトで新卒枠の対象外になる正社員経験" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            第二新卒でもコンサルティングファームへの転職は可能です。大手4社の公式採用ページを確認したところ、<strong>アクセンチュア（社会人経験4か月以上〜5年未満）とEYストラテジー・アンド・コンサルティング（原則3年未満）は「第二新卒採用」の区分を設けています</strong>。
            ただし、2026年11月29日時点ではどちらも募集を停止しています。Strategy&は実務経験者の通年採用に第二新卒を含むと記載しています。
            第二新卒の扱いは会社ごとに異なるため、応募前に各社の採用ページで応募資格と募集状況をご確認ください。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に各社の公式採用ページで確認しています。募集状況は変わることがあります。
          </p>
        </div>

        <h2>コンサル大手4社の第二新卒の扱い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left">第二新卒の扱い</th>
                <th className="p-3 text-left rounded-tr-lg">募集状況（{CHECKED}）</th>
              </tr>
            </thead>
            <tbody>
              {firms.map((f) => (
                <tr key={f.name} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-navy">{f.name}</td>
                  <td className="p-3">{f.rule}</td>
                  <td className="p-3">{f.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-6">
          第二新卒として扱う社会人経験の上限は、EYの3年未満からアクセンチュアの5年未満まで差があります（当サイト集計）。アクセンチュアは、同社の別の採用ページでは「社会人経験4ヶ月以上4年未満の方は第二新卒にご応募ください」と記載しており、ページによって上限の表記が異なります。
        </p>
        <div className="space-y-4 mb-10">
          {firms.map((f) => (
            <div key={f.name} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{f.name}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.quote}</p>
              <p className="text-xs text-text-muted mt-2">
                出典：<a href={f.url} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{f.name} 公式採用ページ</a>（{CHECKED}確認）
              </p>
            </div>
          ))}
        </div>

        <h2>第二新卒でコンサルに入った場合の年収の目安</h2>
        <p>
          アクセンチュアの第二新卒採用ページでは、標準年収額6,630,000円（個人・法人業績賞与と各種手当を含んだ場合の理論値）、年額基本給4,800,000円と記載されています。
          統計では、賃金構造基本統計調査（令和7年）にコンサルタントだけの職種区分はなく、最も近い職種は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（令和7年）</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">20〜24歳</th>
                <th className="p-3 text-right">25〜29歳</th>
                <th className="p-3 text-right rounded-tr-lg">全年齢</th>
              </tr>
            </thead>
            <tbody>
              {wage.map((w) => (
                <tr key={w.k} className="border-b border-gray-100">
                  <td className="p-3">{w.k}</td>
                  <td className="p-3 text-right">{w.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{yr(w.a2024)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yr(w.a2529)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yr(w.all)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：e-Stat 令和7年 賃金構造基本統計調査（職種）第1表・第5表（一般労働者・男女計・企業規模計）。年収は所定内給与×12＋年間賞与で当サイトが計算した目安です。{CHECKED}確認。
        </p>
        <p className="mb-10">
          コンサル会社の平均年収は、有価証券報告書の値を<Link href="/company/baycurrent/" className={link}>ベイカレント</Link>や<Link href="/company/nri/" className={link}>野村総合研究所</Link>の企業ページ、<Link href="/company/it-consultant-salary/" className={link}>ITコンサル・SIerの年収ランキング</Link>で掲載しています。
          有価証券報告書の平均年間給与は社員全体の平均で、第二新卒で入社した直後の年収とは異なる点にご注意ください。
        </p>

        <h2>第二新卒でコンサルを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "自分の社会人経験の年数を各社の区分に当てはめる", d: "同じ社会人2年目でも、デロイト トーマツ コンサルティングではキャリア採用、EYでは第二新卒採用の対象になります。応募する会社ごとに、どの区分で応募するかを確認してください。" },
            { t: "募集停止中の会社は再開の時期を待つか、キャリア採用を検討する", d: "第二新卒採用は募集を止めている時期があります。転職エージェントに登録しておくと、募集の再開や、第二新卒を受け入れるキャリア採用の求人の紹介を受けられる場合があります。" },
            { t: "コンサル特化型と第二新卒向けのエージェントを併用する", d: "コンサル業界に特化したエージェントは業界の選考対策に強く、第二新卒向けのエージェントは若手の書類・面接対策に強みがあります。両方を使い分ける方法があります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          コンサル業界のエージェントは<Link href="/industry/consulting/" className={link}>コンサル業界におすすめの転職エージェント</Link>、第二新卒向けは<Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link>、
          第二新卒の期間は<Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまで</Link>で解説しています。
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
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/rolandberger-dai2-shinsotsu/" className={link}>ローランド・ベルガーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/kearney-dai2-shinsotsu/" className={link}>A.T. カーニーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/abeam-dai2-shinsotsu/" className={link}>アビームコンサルティングに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/gaishi-agent/" className={link}>外資系に強い転職エージェント</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/industry/consulting/" className={link}>コンサル業界におすすめの転職エージェント</Link></li>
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
