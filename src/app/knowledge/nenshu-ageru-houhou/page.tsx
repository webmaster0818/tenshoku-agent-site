import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nenshu-ageru-houhou/" },
  title: "年収を上げる方法5つを公的統計で比較｜昇給は月13,926円・資格手当は月2.15万円・転職で賃金が増えた人は40.8%【2026年】",
  description:
    "年収を上げる方法を、昇給・資格手当・昇進・転職・副業の5つに分け、厚生労働省などの統計で増える金額の目安を比較しました。令和8年の昇給は平均月13,926円、係長級と非役職者の賃金差は月8.87万円、副業収入の中央値は月5万円です。注意点も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収を上げる方法5つを公的統計で比較｜昇給・資格手当・昇進・転職・副業",
    description: "それぞれの方法で増える金額の目安と、実現しやすさ、注意点を公的統計でまとめています。",
  },
};

const CHECKED = "2026年12月16日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");
const man = (v: number) => (v / 10000).toFixed(1); // 円→万円

// 月額の目安（円）
const RAISE = 13926; // 令和8年 賃金引上げ等の実態に関する調査 第2表
const SHIKAKU = 21500; // 令和7年 就労条件総合調査 第27表 技能手当、技術（資格）手当など
const PART = 50000; // JILPT No.245 図表2-4-21 正社員の中央値
const ROLE = [
  { k: "非役職者", m: 310500, age: 41.8, t: 10.8 },
  { k: "係長級", m: 399200, age: 45.4, t: 17.5 },
  { k: "課長級", m: 529200, age: 49.5, t: 20.9 },
  { k: "部長級", m: 635800, age: 53.1, t: 22.6 },
];
const BASE = ROLE[0].m;
const KAKARI = ROLE[1].m - BASE;

const WAYS = [
  { k: "今の会社で昇給を待つ", a: `約${man(RAISE * 12)}万円`, b: `1人平均の改定額 月${n(RAISE)}円（4.4%）`, c: "92.0%の企業が賃上げを実施または予定" },
  { k: "資格・技能の手当を得る", a: `約${man(SHIKAKU * 12)}万円`, b: "支給された人の平均 月21,500円", c: "手当がある企業は53.0%" },
  { k: "昇進する（係長級）", a: `約${man(KAKARI * 12)}万円`, b: `非役職者との差 月${n(KAKARI)}円`, c: "係長級の平均は45.4歳・勤続17.5年" },
  { k: "転職する", a: "統計に金額なし", b: "賃金が増えた人40.8%（うち1割以上の増加28.2%）", c: "減った人も31.0%" },
  { k: "副業をする", a: `約${man(PART * 12)}万円`, b: "正社員の副業収入の中央値 月50,000円", c: "副業をしている正規の職員・従業員は2.5%" },
];

// 令和8年 賃金引上げ等の実態に関する調査 第2表
const SIZE = [
  { k: "5,000人以上", a: 16680, r: 4.8 },
  { k: "1,000〜4,999人", a: 15402, r: 4.7 },
  { k: "300〜999人", a: 12912, r: 4.2 },
  { k: "100〜299人", a: 11279, r: 3.9 },
];

// 令和7年 賃金構造基本統計調査 概況 第4表（男女計・所定内給与額・千円）
const COMPANY = [
  { k: "25〜29歳", l: 301.7, m: 270.6, s: 258.2 },
  { k: "30〜34歳", l: 344.6, m: 299.4, s: 286.5 },
  { k: "35〜39歳", l: 386.3, m: 322.3, s: 305.3 },
  { k: "40〜44歳", l: 422.0, m: 346.1, s: 318.9 },
  { k: "45〜49歳", l: 439.3, m: 362.1, s: 330.0 },
  { k: "年齢計", l: 385.1, m: 326.2, s: 305.6 },
];

const faq = [
  {
    q: "年収を上げるのに一番効果が大きい方法は何ですか？",
    a: `統計上の金額の差が最も大きいのは昇進です。係長級と非役職者の賃金の差は月${n(KAKARI)}円で、単純に12か月分にすると約${man(KAKARI * 12)}万円になります。ただし、係長級の平均年齢は45.4歳で、年齢や勤続年数の違いも含む差のため、昇進した直後にこの金額が増えるわけではありません。`,
  },
  {
    q: "転職すれば年収は上がりますか？",
    a: "厚生労働省「令和7年 雇用動向調査」では、転職で賃金が増加した人は40.8%、変わらない人は25.5%、減少した人は31.0%でした。1割以上増えた人は28.2%、1割以上減った人は21.9%です。年齢によって差があり、50歳以上では減少した人のほうが多くなっています。",
  },
  {
    q: "資格を取れば必ず手当がもらえますか？",
    a: "必ずではありません。技能手当・技術（資格）手当などを支給する企業は53.0%です（令和6年11月分）。対象の資格と金額は会社ごとに異なるため、受験の前に就業規則や賃金規程で確認する必要があります。",
  },
  {
    q: "会社員の副業はどのくらいの収入になりますか？",
    a: "労働政策研究・研修機構の2022年10月の調査では、本業が正社員の人の副業収入（すべての副業の合計・1か月あたり）は平均100,526円、中央値50,000円でした。一部の高い収入が平均を引き上げているため、目安には中央値が向いています。",
  },
  {
    q: "昇給だけで年収はどのくらい上がりますか？",
    a: `令和8年の1人平均賃金の改定額は月${n(RAISE)}円で、12か月分では約${man(RAISE * 12)}万円です。常用労働者100人以上の民営企業が対象の平均で、5,000人以上の企業は月16,680円、100〜299人の企業は月11,279円と規模によって差があります。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「令和8年 賃金引上げ等の実態に関する調査」賃金の改定の実施状況（第1表）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/jittai/26/dl/01.pdf" },
  { label: "厚生労働省「令和8年 賃金引上げ等の実態に関する調査」賃金の改定額及び改定率（第2表）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/jittai/26/dl/02.pdf" },
  { label: "厚生労働省「令和8年 賃金引上げ等の実態に関する調査」定期昇給制度（第3表）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/jittai/26/dl/03.pdf" },
  { label: "厚生労働省「令和7年 就労条件総合調査」第26表 手当の種類別支給企業割合（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040425693" },
  { label: "厚生労働省「令和7年 就労条件総合調査」第27表 手当の種類別 労働者1人平均支給額（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040425694" },
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」役職別にみた賃金（第8表）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/08.pdf" },
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」企業規模別にみた賃金（第4表）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/04.pdf" },
  { label: "厚生労働省「令和7年 雇用動向調査結果の概況」転職入職者の賃金変動状況（表6）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf" },
  { label: "労働政策研究・研修機構 調査シリーズNo.245「副業者の就労に関する調査」図表2-4-21", url: "https://www.jil.go.jp/institute/research/2024/245.html" },
  { label: "総務省統計局「令和4年 就業構造基本調査 結果の要約・概要」副業がある者", url: "https://www.stat.go.jp/data/shugyou/2022/pdf/kgaiyou.pdf" },
];
const th = "p-3 text-right whitespace-nowrap";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "年収を上げる方法" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            年収を上げる方法5つを公的統計で比較｜昇給・資格手当・昇進・転職・副業で増える金額の目安
          </h1>
          <p className="text-text-secondary leading-relaxed">
            年収を上げる主な方法は、<strong>昇給、資格などの手当、昇進、転職、副業</strong>の5つです。
            統計上の金額の差が最も大きいのは昇進（係長級で年換算 約{man(KAKARI * 12)}万円）ですが、到達までに年数がかかります。短い期間で変えられる可能性があるのは転職と副業で、転職では賃金が増えた人が40.8%いる一方、減った人も31.0%います。
          </p>
          <div className="overflow-x-auto mt-5">
            <table className="w-full text-sm border-collapse bg-white">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left">方法</th>
                  <th className="p-3 text-left">増える金額の目安（年換算）</th>
                  <th className="p-3 text-left">もとになる統計</th>
                  <th className="p-3 text-left">実現のしやすさの参考</th>
                </tr>
              </thead>
              <tbody>
                {WAYS.map((x) => (
                  <tr key={x.k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-navy">{x.k}</td>
                    <td className="p-3 whitespace-nowrap">{x.a}</td>
                    <td className="p-3">{x.b}</td>
                    <td className="p-3">{x.c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-muted mt-3">
            年換算は月額を12倍した当サイトの計算で、税金・社会保険料を引く前の金額です。賞与への影響は含みません。調査ごとに対象と時期が異なるため、方法どうしの差は目安としてご覧ください。
          </p>
        </div>

        <h2>方法1：今の会社で昇給を積み重ねる</h2>
        <p className="mb-4">
          厚生労働省の令和8年の調査では、1人平均賃金の改定額は月{n(RAISE)}円（前年13,601円）、改定率は4.4%（前年と同率）でした。1人平均賃金を引き上げた、または引き上げる企業は92.0%です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模</th>
                <th className={th}>改定額（月）</th>
                <th className={th}>改定率</th>
                <th className={`${th} rounded-tr-lg`}>12か月分</th>
              </tr>
            </thead>
            <tbody>
              {SIZE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={th}>{n(x.a)}円</td>
                  <td className={th}>{x.r.toFixed(1)}%</td>
                  <td className={th}>約{man(x.a * 12)}万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※令和8年 賃金引上げ等の実態に関する調査 第2表。常用労働者100人以上の民営企業が対象で、9〜12月の予定を含みます。12か月分は当サイトの計算です。</p>
        <p className="mb-10">
          定期昇給制度がある企業は84.2%で、内容は「その他（業績評価など）」が73.0%、「自動昇給」が28.4%です（複数回答）。評価で決まる会社が多いため、評価項目と昇給額の関係を上司に確認し、期初の目標に反映させることが現実的な方法です。昇給の詳しい内訳は<Link href="/knowledge/shoukyu-heikin/" className={link}>昇給の平均</Link>で、前年までの調査をもとにまとめています。
        </p>

        <h2>方法2：資格・技能の手当を得る</h2>
        <p className="mb-10">
          技能手当・技術（資格）手当などを支給する企業は53.0%で、支給された人の平均は月21,500円です（令和6年11月分）。企業規模別の平均は、1,000人以上が20,900円、100〜999人が19,800円、30〜99人が25,000円で、規模が大きいほど高いわけではありません。
          手当の対象になる資格は会社ごとに決まっています。受験費用や勉強時間をかける前に、就業規則や賃金規程で対象資格、金額、支給される期間（毎月か、合格時の一時金か）を確認することをおすすめします。
        </p>

        <h2>方法3：昇進して役職に就く</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">役職</th>
                <th className={th}>賃金（月）</th>
                <th className={th}>非役職者との差</th>
                <th className={th}>平均年齢</th>
                <th className={`${th} rounded-tr-lg`}>平均勤続</th>
              </tr>
            </thead>
            <tbody>
              {ROLE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className={th}>{man(x.m)}万円</td>
                  <td className={th}>{x.m === BASE ? "—" : `+${((x.m - BASE) / 10000).toFixed(2)}万円`}</td>
                  <td className={th}>{x.age}歳</td>
                  <td className={th}>{x.t}年</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※令和7年 賃金構造基本統計調査 第8表（男女計・雇用期間の定めのない一般労働者）。賃金は所定内給与額で、残業代と賞与は含みません。</p>
        <p className="mb-10">
          役職が上がるほど平均年齢と勤続年数も高くなるため、差のすべてが昇進による増加とはいえません。また、管理監督者に当たる役職に就くと時間外・休日の割増賃金の対象外になり、残業の多い人は昇進の直後に増加幅が小さくなることがあります。打診を受けたときは、役職手当の額と残業代の扱いを確認しておくと安心です。
        </p>

        <h2>方法4：転職する</h2>
        <p className="mb-4">
          令和7年の雇用動向調査では、転職で賃金が増えた人は40.8%（1割以上の増加は28.2%）、減った人は31.0%（1割以上の減少は21.9%）でした。年齢別の結果は<Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link>で確認できます。
          転職先を選ぶときに影響が大きい条件の1つが企業規模です。年齢が上がるほど、大企業と中小企業の賃金の差が広がります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className={th}>大企業</th>
                <th className={th}>中企業</th>
                <th className={th}>小企業</th>
                <th className={`${th} rounded-tr-lg`}>大企業と小企業の差</th>
              </tr>
            </thead>
            <tbody>
              {COMPANY.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={th}>{(x.l / 10).toFixed(2)}万円</td>
                  <td className={th}>{(x.m / 10).toFixed(2)}万円</td>
                  <td className={th}>{(x.s / 10).toFixed(2)}万円</td>
                  <td className={th}>{((x.l - x.s) / 10).toFixed(2)}万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※令和7年 賃金構造基本統計調査 第4表（男女計・所定内給与額・月額）。大企業は常用労働者1,000人以上、中企業は100〜999人、小企業は10〜99人です。</p>
        <p className="mb-10">
          職種を変えずに賃金水準の高い業種や規模の会社へ移ると、これまでの経験を評価されやすくなります。職種ごとの水準は<Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link>で確認できます。
          内定が出たら、基本給・固定残業代・賞与の算定方法を分けて確認し、提示額の総額だけで比べないことが大切です。
        </p>

        <h2>方法5：副業をする</h2>
        <p className="mb-10">
          労働政策研究・研修機構の調査（2022年10月）では、本業が正社員の人の副業収入は平均が月100,526円、中央値が月50,000円でした。平均は一部の高収入の人に引き上げられており、半数は月5万円以下です。
          副業をしている人は、正規の職員・従業員では2.5%です（総務省 令和4年 就業構造基本調査）。始める前に、勤務先の就業規則で副業の可否と届け出の方法を確認してください。勤務先が1か所の会社員で、業務委託など給与以外の副業による所得（収入から必要経費を引いた額）が年20万円を超えると、原則として所得税の確定申告が必要です。副業もアルバイトなどの給与の場合は、別の条件になります。
        </p>

        <h2>どの方法から始めるか</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>評価制度がはっきりしている会社に勤めている方は、昇給と昇進の条件を確認するところから始めると、費用も手間もかかりません。</li>
          <li>対象資格の手当がある会社では、すでに仕事で使っている分野の資格を優先すると、手当と次の転職の両方に生かせます。</li>
          <li>昇給の見込みが小さい方や、同じ職種の水準より賃金が低い方は、在職中のまま転職市場での提示額を確認する方法があります。</li>
          <li>副業は本業の労働時間と合わせて負担が増えます。続けられる時間を先に決めておくことをおすすめします。</li>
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
          <li><Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link></li>
          <li><Link href="/knowledge/shoukyu-heikin/" className={link}>昇給の平均</Link></li>
          <li><Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link></li>
          <li><Link href="/knowledge/josei-hatarakiyasui-ranking/" className={link}>女性が働きやすい会社ランキング</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス向けの転職エージェント</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。副業の確定申告は<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer" className={link}>国税庁 No.1900</a>の条件によります。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
