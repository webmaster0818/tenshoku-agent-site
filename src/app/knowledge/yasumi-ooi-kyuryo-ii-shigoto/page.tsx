import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/yasumi-ooi-kyuryo-ii-shigoto/" },
  title: "休みが多くて給料がいい仕事は？年間休日と年収を16産業で突き合わせると情報通信・電気ガス・金融・学術専門の4産業が両方とも上位【厚労省 令和7年調査】",
  description:
    "休みが多くて給料がいい仕事を、厚生労働省の就労条件総合調査（年間休日）と賃金構造基本統計調査（年収相当）を16産業で突き合わせて当サイトで分析しました。年間休日120日以上の労働者の割合、残業時間、企業規模による差も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "休みが多くて給料がいい仕事は？年間休日と年収を16産業で突き合わせ【厚労省 令和7年調査】",
    description: "情報通信・電気ガス・金融・学術専門の4産業は、年間休日121日以上・年収相当700万円前後と両方とも上位でした。",
  },
};

const CHECKED = "2026年12月8日";
const link = "text-teal font-bold hover:underline";

// h: 労働者1人平均年間休日総数（就労条件総合調査 令和7年 第7表）
// s120: 年間休日120日以上が適用される労働者の割合（同 第7表「120〜129日」＋「130日以上」・当サイトで合算）
// kimatte: きまって支給する現金給与額（千円）・bonus: 年間賞与その他特別給与額（千円）・ot: 超過実労働時間数（時間/月）
// （賃金構造基本統計調査 令和7年 一般労働者 産業大分類 第1表・民営・企業規模10人以上・男女計・学歴計）
const ROWS = [
  { k: "情報通信業", h: 123.2, s120: 93.5, kimatte: 438.8, bonus: 1418.5, ot: 11 },
  { k: "学術研究，専門・技術サービス業", h: 122.1, s120: 88.5, kimatte: 471.6, bonus: 1481.4, ot: 11 },
  { k: "電気・ガス・熱供給・水道業", h: 121.9, s120: 90.1, kimatte: 507.7, bonus: 1461.2, ot: 15 },
  { k: "金融業，保険業", h: 121.7, s120: 98.7, kimatte: 462.6, bonus: 1688.2, ot: 9 },
  { k: "製造業", h: 119.3, s120: 70.9, kimatte: 366.5, bonus: 1137.9, ot: 13 },
  { k: "不動産業，物品賃貸業", h: 118.9, s120: 65.3, kimatte: 389.0, bonus: 1252.7, ot: 11 },
  { k: "建設業", h: 117.9, s120: 61.5, kimatte: 396.5, bonus: 1163.4, ot: 11 },
  { k: "教育，学習支援業", h: 116.7, s120: 55.4, kimatte: 393.8, bonus: 1254.4, ot: 5 },
  { k: "卸売業，小売業", h: 116.3, s120: 47.9, kimatte: 370.3, bonus: 1176.5, ot: 8 },
  { k: "医療，福祉", h: 115.1, s120: 44.2, kimatte: 337.9, bonus: 732.7, ot: 6 },
  { k: "サービス業（他に分類されないもの）", h: 114.0, s120: 49.0, kimatte: 313.3, bonus: 501.7, ot: 12 },
  { k: "鉱業，採石業，砂利採取業", h: 113.3, s120: 33.4, kimatte: 420.0, bonus: 1443.8, ot: 11 },
  { k: "生活関連サービス業，娯楽業", h: 109.4, s120: 28.8, kimatte: 313.6, bonus: 547.8, ot: 8 },
  { k: "複合サービス事業", h: 108.8, s120: 27.1, kimatte: 339.2, bonus: 1095.0, ot: 9 },
  { k: "宿泊業，飲食サービス業", h: 108.0, s120: 13.2, kimatte: 303.0, bonus: 389.6, ot: 12 },
  { k: "運輸業，郵便業", h: 107.6, s120: 23.5, kimatte: 366.9, bonus: 658.2, ot: 23 },
];
const ALL = { h: 116.6, s120: 57.5, kimatte: 370.5, bonus: 1009.6, ot: 11 };
const annual = (x: { kimatte: number; bonus: number }) => (x.kimatte * 12 + x.bonus) / 10; // 万円
const ALL_ANNUAL = annual(ALL);
const BOTH = ROWS.filter((x) => x.h > ALL.h && annual(x) > ALL_ANNUAL);

// 就労条件総合調査 令和7年 第4表（企業規模別・労働者1人平均年間休日総数）
const SIZE = [
  { k: "1,000人以上", v: 118.9 },
  { k: "300〜999人", v: 118.1 },
  { k: "100〜299人", v: 115.8 },
  { k: "30〜99人", v: 112.4 },
];

const faq = [
  {
    q: "休みが多くて給料がいい仕事は何ですか？",
    a: "産業で見ると、情報通信業・学術研究，専門・技術サービス業・電気・ガス・熱供給・水道業・金融業，保険業の4産業が、年間休日（労働者1人平均121.7〜123.2日）と年収相当（約668万〜755万円）の両方で上位でした。厚生労働省の就労条件総合調査と賃金構造基本統計調査（いずれも令和7年）を当サイトで突き合わせた結果です。",
  },
  {
    q: "年間休日の平均は何日ですか？",
    a: "就労条件総合調査（令和7年）では、労働者1人平均年間休日総数は116.6日、1企業平均は112.4日です（令和6年1年間の値）。労働者の57.5%は年間休日120日以上の企業で働いています（当サイトで「120〜129日」と「130日以上」を合算）。",
  },
  {
    q: "休みが少ない産業はどこですか？",
    a: "労働者1人平均年間休日が少ないのは、運輸業，郵便業（107.6日）、宿泊業，飲食サービス業（108.0日）、複合サービス事業（108.8日）、生活関連サービス業，娯楽業（109.4日）です。運輸業，郵便業は超過実労働時間（残業）も月23時間と16産業で最も長くなっています。",
  },
  {
    q: "同じ産業なら会社の規模で休みは変わりますか？",
    a: "変わります。労働者1人平均年間休日は、従業員1,000人以上の企業で118.9日、30〜99人の企業で112.4日と6.5日の差があります。製造業では1,000人以上の企業で122.2日、30〜99人で113.3日です。",
  },
  {
    q: "この比較で注意することはありますか？",
    a: "産業の平均どうしの比較で、個々の会社や職種の条件を示すものではありません。また、年間休日は常用労働者30人以上の民営企業、賃金は10人以上の民営事業所が対象で、休日は令和6年1年間、賃金は令和7年6月分の給与と令和6年の賞与と、対象と時期が少しずれています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省 令和7年就労条件総合調査 第7表 産業・企業規模別 労働者1人平均年間休日総数（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040389670&fileKind=1" },
  { label: "厚生労働省 令和7年就労条件総合調査 結果の概況（第4表 企業規模別 年間休日総数）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaiyou01.pdf" },
  { label: "厚生労働省 令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "休みが多くて給料がいい仕事" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            休みが多くて給料がいい仕事は？年間休日と年収を16産業で突き合わせると情報通信・電気ガス・金融・学術専門の4産業が両方とも上位【厚労省 令和7年調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "116.6日", l: "労働者1人平均年間休日総数（全産業）" },
              { v: `約${Math.round(ALL_ANNUAL)}万円`, l: "年収相当（全産業・当サイト計算）" },
              { v: "123.2日", l: "年間休日が最も多い産業（情報通信業）" },
              { v: `${BOTH.length}産業`, l: "休日・年収相当とも全産業平均を上回る産業" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省の2つの調査を16の産業で突き合わせると、<strong>情報通信業・学術研究，専門・技術サービス業・電気・ガス・熱供給・水道業・金融業，保険業</strong>の4産業は、労働者1人平均の年間休日が121.7〜123.2日、年収相当が約668万〜755万円で、休みと給料の両方が上位でした。
            この4産業では、年間休日120日以上の企業で働く労働者が88.5〜98.7%を占めます。反対に、運輸業，郵便業と宿泊業，飲食サービス業は、年間休日が108日前後で年収相当も全産業平均を下回りました。
          </p>
          <p className="text-xs text-text-muted mt-3">
            就労条件総合調査（令和7年）と賃金構造基本統計調査（令和7年）の原表を{CHECKED}に確認し、当サイトで突き合わせました。年収相当は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で計算した目安です。
          </p>
        </div>

        <h2>16産業の年間休日と年収相当</h2>
        <p className="mb-4">年間休日の多い順に並べています。太字は、年間休日と年収相当の両方が全産業平均を上回る産業です。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">産業</th>
                <th className="p-3 text-right">年間休日（労働者1人平均）</th>
                <th className="p-3 text-right">120日以上の労働者の割合</th>
                <th className="p-3 text-right">年収相当</th>
                <th className="p-3 text-right rounded-tr-lg">残業（月）</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((x) => {
                const both = x.h > ALL.h && annual(x) > ALL_ANNUAL;
                return (
                  <tr key={x.k} className={`border-b border-gray-100 ${both ? "font-bold text-navy" : ""}`}>
                    <td className="p-3">{x.k}</td>
                    <td className="p-3 text-right">{x.h.toFixed(1)}日</td>
                    <td className="p-3 text-right">{x.s120.toFixed(1)}%</td>
                    <td className="p-3 text-right">約{Math.round(annual(x))}万円</td>
                    <td className="p-3 text-right">{x.ot}時間</td>
                  </tr>
                );
              })}
              <tr className="border-b border-gray-100 bg-warm-gray">
                <td className="p-3">全産業</td>
                <td className="p-3 text-right">{ALL.h.toFixed(1)}日</td>
                <td className="p-3 text-right">{ALL.s120.toFixed(1)}%</td>
                <td className="p-3 text-right">約{Math.round(ALL_ANNUAL)}万円</td>
                <td className="p-3 text-right">{ALL.ot}時間</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※年間休日と120日以上の割合：就労条件総合調査 令和7年 第7表（常用労働者30人以上の民営法人・令和6年1年間）。120日以上の割合は「120〜129日」と「130日以上」を当サイトで合算しました。年収相当と残業（超過実労働時間数）：賃金構造基本統計調査 令和7年 一般労働者 産業大分類 第1表（民営事業所・企業規模10人以上・男女計・学歴計）。年収相当は当サイトの計算で、1万円未満を四捨五入しています。
        </p>
        <p className="mb-10">
          年間休日と年収相当の両方が全産業平均を上回ったのは、{BOTH.map((x) => x.k).join("・")}の{BOTH.length}産業です。中でも、年間休日の上位4産業と年収相当の上位4産業は同じ顔ぶれ（情報通信・学術研究，専門・技術サービス・電気・ガス・金融，保険）で、年間休日121日以上・年収相当約668万円以上で、全産業平均（{ALL.h}日・約{Math.round(ALL_ANNUAL)}万円）との差がはっきりしています。
          鉱業，採石業，砂利採取業は年収相当が約648万円と高い一方で、年間休日は113.3日と平均を下回り、給料と休みの両立という点では差が出ています。
        </p>

        <h2>上位4産業の特徴</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "情報通信業（123.2日・約668万円）", d: "年間休日は16産業で最も多く、労働者の93.5%が年間休日120日以上の企業で働いています。ソフトウェア開発・通信・放送・インターネット関連などが含まれ、職種ではシステムエンジニアやプログラマーが代表的です。" },
            { t: "学術研究，専門・技術サービス業（122.1日・約714万円）", d: "研究機関、法律・会計事務所、コンサルティング、設計事務所、広告業などが含まれます。専門職が多く、きまって支給する現金給与額は月471.6千円です。" },
            { t: "電気・ガス・熱供給・水道業（121.9日・約755万円）", d: "年収相当は16産業で最も高い一方、残業は月15時間と全産業平均（11時間）より長めです。設備の保守・運用で交替勤務がある職場も含まれます。" },
            { t: "金融業，保険業（121.7日・約724万円）", d: "年間休日120日以上の労働者の割合が98.7%と16産業で最も高く、残業は月9時間です。年間賞与その他特別給与額は1,688.2千円で、年収相当に占める賞与の比重が大きい産業です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>企業規模で変わる年間休日</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模</th>
                <th className="p-3 text-right rounded-tr-lg">労働者1人平均年間休日総数</th>
              </tr>
            </thead>
            <tbody>
              {SIZE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v}日</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※就労条件総合調査 令和7年 結果の概況 第4表（令和6年1年間）。</p>
        <p className="mb-10">
          1,000人以上の企業と30〜99人の企業では、年間休日に6.5日の差があります。製造業でも1,000人以上の企業は122.2日、30〜99人の企業は113.3日です（第7表）。
          同じ産業でも会社の規模で休みの水準が変わるため、産業選びとあわせて、求人票の「年間休日」の数字を確認することが大切です。年間休日の目安は<Link href="/knowledge/annual-holidays-120/" className={link}>年間休日120日は多いか</Link>、<Link href="/knowledge/annual-holidays-130/" className={link}>年間休日130日の企業の割合</Link>で解説しています。
        </p>

        <h2>休みが多くて給料がいい会社を選ぶときの確認点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "求人票の年間休日と「完全週休2日制」の表記を見る", d: "「週休2日制」は月に1回以上2日の休みがある週があるという意味で、毎週2日休めるとは限りません。毎週2日の休みがあるのは「完全週休2日制」です。年間休日の日数とあわせて確認してください。" },
            { t: "年収の内訳（賞与と固定残業代）を確認する", d: "金融業，保険業のように賞与の比重が大きい産業では、業績で年収が変わりやすくなります。月給に固定残業代が含まれていないかも確認すると、休みと給料のバランスを比べやすくなります。" },
            { t: "同じ産業の中で会社の規模を比べる", d: "企業規模による休日の差は6.5日あります。中小企業でも年間休日120日以上の会社はありますが、平均では規模の大きい会社ほど休日が多い傾向です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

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
          <li><Link href="/knowledge/annual-holidays-120/" className={link}>年間休日120日は多いか</Link></li>
          <li><Link href="/knowledge/annual-holidays-130/" className={link}>年間休日130日の企業の割合</Link></li>
          <li><Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の平均年収ランキング</Link></li>
          <li><Link href="/knowledge/stress-nai-shigoto/" className={link}>ストレスの少ない仕事</Link></li>
          <li><Link href="/review/axis-consulting/" className={link}>アクシスコンサルティングの評判（コンサル業界への転職）</Link></li>
          <li><Link href="/knowledge/shokuba-waruguchi/" className={link}>職場で悪口が聞こえるときの対処法</Link></li>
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
