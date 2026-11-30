import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shigoto-yametai-30dai/" },
  title: "30代で仕事を辞めたいときに確認すること｜強いストレスがある人は73.3%で年代別に最多【令和6年 労働安全衛生調査】",
  description:
    "30代で仕事を辞めたいと感じる理由を厚生労働省の統計で確認しています。仕事に強い不安・悩み・ストレスがある30代は73.3%で、内容は「仕事の失敗、責任の発生等」42.7%、「仕事の量」42.2%、「会社の将来性」32.2%の順です。30代の男性が前職を辞めた理由も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "30代で仕事を辞めたいときに確認すること【厚生労働省の統計】",
    description: "30代のストレスの内容と、30代で転職した人が前職を辞めた理由を公的統計で確認しています。",
  },
};

const CHECKED = "2026年11月30日";
const link = "text-teal font-bold hover:underline";
const ANZEN_URL = "https://www.mhlw.go.jp/toukei/list/dl/r06-46-50_kekka-gaiyo02.pdf";
const DOUKOU_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/25-2/dl/kekka_gaiyo-03.pdf";

// 令和6年 労働安全衛生調査（実態調査）個人調査 第17表
const byAge = [
  { a: "20〜29歳", v: 64.9 },
  { a: "30〜39歳", v: 73.3, hl: true },
  { a: "40〜49歳", v: 73.0 },
  { a: "50〜59歳", v: 69.4 },
  { a: "60歳以上", v: 53.2 },
];
// 30〜39歳でストレスがある人を100とした内容別の割合（主なもの3つ以内）と、全年齢の合計
const content = [
  { k: "仕事の失敗、責任の発生等", v30: 42.7, all: 36.2 },
  { k: "仕事の量", v30: 42.2, all: 43.2 },
  { k: "会社の将来性", v30: 32.2, all: 22.2 },
  { k: "顧客、取引先等からのクレーム", v30: 27.6, all: 20.7 },
  { k: "対人関係（セクハラ・パワハラを含む。）", v30: 26.1, all: 26.1 },
  { k: "仕事の質", v30: 20.7, all: 26.4 },
  { k: "役割・地位の変化等（昇進、昇格、配置転換等）", v30: 19.8, all: 19.8 },
  { k: "雇用の安定性", v30: 9.7, all: 11.2 },
];
// 令和6年 雇用動向調査 表5 転職入職者が前職を辞めた理由別割合（男性）
const menReasons = [
  { k: "労働時間、休日等の労働条件が悪かった", a: 10.9, b: 13.5 },
  { k: "給料等収入が少なかった", a: 11.7, b: 11.8 },
  { k: "会社の将来が不安だった", a: 14.9, b: 10.5 },
  { k: "職場の人間関係が好ましくなかった", a: 9.6, b: 8.7 },
  { k: "能力・個性・資格を生かせなかった", a: 3.6, b: 7.9 },
  { k: "仕事の内容に興味を持てなかった", a: 5.7, b: 3.8 },
];

const faq = [
  {
    q: "30代で仕事を辞めたいと感じる人は多いですか？",
    a: "「辞めたい」と感じている人の割合を示す公的統計はありませんが、厚生労働省「令和6年 労働安全衛生調査（実態調査）」で、仕事や職業生活に関して強い不安、悩み、ストレスとなっている事柄がある労働者は、30〜39歳で73.3%です。年齢階級別で最も高く、全年齢の68.3%を5.0ポイント上回っています。",
  },
  {
    q: "30代のストレスの原因で多いものは何ですか？",
    a: "同じ調査で、強いストレスがある30〜39歳の人が挙げた内容（主なもの3つ以内）は、「仕事の失敗、責任の発生等」42.7%、「仕事の量」42.2%、「会社の将来性」32.2%の順です。「会社の将来性」は全年齢の22.2%を10.0ポイント上回り、年齢階級別で最も高くなっています。",
  },
  {
    q: "30代で転職した人はどんな理由で前の会社を辞めていますか？",
    a: "厚生労働省「令和6年 雇用動向調査」で、30〜34歳の男性の転職入職者が前職を辞めた理由は、「その他の個人的理由」22.6%を除くと「会社の将来が不安だった」14.9%、「給料等収入が少なかった」11.7%、「労働時間、休日等の労働条件が悪かった」10.9%の順です。35〜39歳の男性では「その他の個人的理由」15.6%を除くと「労働時間、休日等の労働条件が悪かった」13.5%が最も多くなっています。女性の理由は30代女性の転職のページで解説しています。",
  },
  {
    q: "30代で仕事を辞める前に何を確認すればよいですか？",
    a: "辞めたい理由が今の職場の中で解決できるか（異動・業務量の調整など）、転職先で同じ問題が起きないか、退職後の収入と生活費を確認してください。在職中に転職活動を始めると、収入が途切れずに次の職場を比較できます。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「令和6年 労働安全衛生調査（実態調査）結果の概況」個人調査（第17表）", url: ANZEN_URL },
  { label: "厚生労働省「令和6年 雇用動向調査結果の概況」3 転職入職者の状況（表5）", url: DOUKOU_URL },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "30代で仕事を辞めたいとき" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            30代で仕事を辞めたいときに確認すること｜強いストレスがある30代は73.3%
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "73.3%", l: "仕事に強いストレスがある30代（年齢階級別で最多）" },
              { v: "42.7%", l: "ストレスの内容「仕事の失敗、責任の発生等」" },
              { v: "32.2%", l: "ストレスの内容「会社の将来性」（全年齢は22.2%）" },
              { v: "14.9%", l: "30〜34歳の男性が前職を辞めた理由「会社の将来が不安」" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和6年 労働安全衛生調査」で、仕事や職業生活に強い不安・悩み・ストレスがある人は<strong>30〜39歳で73.3%</strong>と年齢階級別で最も高くなっています。
            30代のストレスの内容は「仕事の失敗、責任の発生等」42.7%、「仕事の量」42.2%に続き、<strong>「会社の将来性」が32.2%</strong>と他の年代より高いのが特徴です。
            実際に30代前半で転職した男性も、前職を辞めた理由の上位に「会社の将来が不安だった」を挙げています。辞めたい理由が今の職場で解決できるかを確認したうえで、転職を検討することをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に厚生労働省の公表資料で確認しています。統計は全体の傾向で、個人の状況によって判断は異なります。
          </p>
        </div>

        <h2>仕事に強いストレスがある人の割合（年齢階級別）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢階級</th>
                <th className="p-3 text-right rounded-tr-lg">強い不安・悩み・ストレスとなっている事柄がある</th>
              </tr>
            </thead>
            <tbody>
              {byAge.map((x) => (
                <tr key={x.a} className={`border-b border-gray-100 ${x.hl ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.a}</td>
                  <td className="p-3 text-right">{x.v}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100"><td className="p-3">全年齢</td><td className="p-3 text-right">68.3%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※出典：<a href={ANZEN_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和6年 労働安全衛生調査（実態調査）結果の概況」個人調査 第17表</a>。20歳未満（28.7%）は省略しています。令和6年は設問の形式が変わったため、令和5年以前の値との比較には注意が必要と注記されています。{CHECKED}確認。
        </p>

        <h2>30代のストレスの内容（全年齢との比較）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">ストレスの内容（主なもの3つ以内）</th>
                <th className="p-3 text-right">30〜39歳</th>
                <th className="p-3 text-right">全年齢</th>
                <th className="p-3 text-right rounded-tr-lg">差</th>
              </tr>
            </thead>
            <tbody>
              {content.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v30}%</td>
                  <td className="p-3 text-right">{x.all}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v30 - x.all >= 0 ? "+" : ""}{(x.v30 - x.all).toFixed(1)}pt</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：同第17表。強い不安・悩み・ストレスとなっている事柄がある労働者を100とした割合です。差は当サイト計算です。
        </p>
        <p className="mb-10">
          30代は「会社の将来性」（+10.0pt）、「顧客、取引先等からのクレーム」（+6.9pt）、「仕事の失敗、責任の発生等」（+6.5pt）が全年齢より高くなっています。
          担当業務の責任が重くなる時期であることと、今の会社で働き続けた場合の将来を考える時期であることが、数値に表れていると考えられます。
          一方、「仕事の質」は全年齢より5.7pt低く、仕事の難しさよりも責任や会社の先行きがストレスになりやすい年代です。
        </p>

        <h2>30代の男性が前職を辞めた理由（令和6年）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">前職を辞めた理由（男性）</th>
                <th className="p-3 text-right">30〜34歳</th>
                <th className="p-3 text-right rounded-tr-lg">35〜39歳</th>
              </tr>
            </thead>
            <tbody>
              {menReasons.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.a}%</td>
                  <td className="p-3 text-right">{x.b}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={DOUKOU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和6年 雇用動向調査結果の概況」表5</a>（転職入職者が前職を辞めた理由別割合）。「その他の個人的理由」（30〜34歳22.6%・35〜39歳15.6%）などは省略しています。{CHECKED}確認。
        </p>
        <p className="mb-10">
          30〜34歳の男性では「会社の将来が不安だった」が14.9%で、「その他の個人的理由」を除くと最も多くなっています。35〜39歳では同じく「その他の個人的理由」を除くと「労働時間、休日等の労働条件が悪かった」が13.5%で最も多く、「能力・個性・資格を生かせなかった」も7.9%と30代前半より高くなります。
          30代女性の理由と転職後の賃金の変化は<Link href="/knowledge/30dai-josei-tenshoku/" className={link}>30代女性の転職</Link>で解説しています。
        </p>

        <h2>30代で辞める前に確認すること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "辞めたい理由が今の職場で解決できるか", d: "仕事の量や担当業務の責任が原因であれば、上司への相談や異動で解決できる場合があります。会社の将来性や給与水準が原因であれば、社内での解決は難しく、転職を検討する理由になります。" },
            { t: "転職先で同じ問題が起きないか", d: "前職を辞めた理由が労働時間であれば、応募先の所定労働時間・残業時間・年間休日を求人票と面接で確認します。会社の将来性が理由であれば、応募先の業績（上場企業は有価証券報告書）を確認できます。" },
            { t: "在職中に転職活動を始める", d: "退職してから活動すると、収入が途切れるうえに、決まるまでの期間が読めません。30代は経験を評価する中途採用の求人が多いため、在職中に応募先を比べてから退職を決めると判断しやすくなります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          30代向けの転職エージェントは<Link href="/age/30s/" className={link}>30代におすすめの転職エージェント</Link>、
          辞めるタイミングは<Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞め時</Link>、
          退職の手順は<Link href="/knowledge/kaisha-yamekata/" className={link}>会社の辞め方</Link>で解説しています。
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
          <li><Link href="/age/30s/" className={link}>30代におすすめの転職エージェント</Link></li>
          <li><Link href="/knowledge/30dai-josei-tenshoku/" className={link}>30代女性の転職</Link></li>
          <li><Link href="/knowledge/shigoto-muitenai/" className={link}>仕事が向いてないと感じて辞めたいとき</Link></li>
          <li><Link href="/knowledge/dougyo-tasha-tenshoku/" className={link}>同業他社への転職</Link></li>
          <li><Link href="/knowledge/salary-30sai/" className={link}>30歳の平均年収</Link></li>
          <li><Link href="/knowledge/gesshu-31man-tedori/" className={link}>月収31万円の手取り</Link></li>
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
