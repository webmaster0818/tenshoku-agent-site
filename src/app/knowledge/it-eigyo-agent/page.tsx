import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/it-eigyo-agent/" },
  title: "IT営業の転職エージェント｜営業職の求人を扱う4社を公式サイトで確認・システム営業の年収の目安は約659万円【令和7年 賃金構造基本統計調査】",
  description:
    "IT営業・SaaS営業への転職で使える転職エージェント4社を、各公式サイトに掲載された営業職求人の扱い（2026年12月4日確認）で比較しました。賃金構造基本統計調査によるシステム営業の年収の目安と、経験年数別の給与も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "IT営業の転職エージェント｜営業職の求人を扱う4社と年収の目安",
    description: "IT営業の求人を扱う転職エージェント4社の公式情報と、厚生労働省の統計による営業職の年収を掲載しています。",
  },
};

const CHECKED = "2026年12月4日";

// 各社公式サイト（2026年12月4日確認）
const AGENTS = [
  {
    name: "リクルートエージェント",
    href: "/review/recruit-agent/",
    kind: "総合型",
    sales: "職種分類「営業」の下に「IT/通信製品営業」「Webサービス/ゲーム営業」の区分があります。",
    scale: "公開求人約72万件・非公開求人約24万件（2026年11月30日時点・表示件数は採用予定数）",
    fit: "IT営業とあわせて他業界の営業求人も比べたい人",
  },
  {
    name: "ギークリー",
    href: "/review/geekly/",
    kind: "IT・Web・ゲーム業界特化",
    sales: "職種「営業関連」の下に中分類「IT営業」があり、「営業（受託システム開発・ITコンサルティング）」「営業（ソフトウェアパッケージ・SaaS）」「プリセールス・セールスエンジニア」に分かれています。",
    scale: "職種「営業関連」4,543件（求人検索の表示）",
    fit: "IT業界の中で、受託開発・SaaS・プリセールスのどれを目指すかを決めている人",
  },
  {
    name: "hape Agent",
    href: "/review/hape-agent/",
    kind: "営業職特化",
    sales: "よくある質問で「IT、インターネット、広告、人材、メーカー、商社、サービスなど、多岐に渡る業界の営業職求人」を紹介すると説明しています。",
    scale: "求人数25,000件超（公式サイト表記）",
    fit: "営業職のまま業界をITに変えたい人",
  },
  {
    name: "SaaSfield",
    href: "/review/saasfield/",
    kind: "SaaS業界特化",
    sales: "SaaS業界の営業職（IS・FS・CS）について「未経験からの挑戦も多い一方で ポジションごと、プロダクトごとに 求められるスキルや適性が異なり」と説明しています。",
    scale: "求人件数の公表なし。運営は株式会社AMIキャリア（2024年10月設立・有料職業紹介事業許可番号 13-ユ-317207）",
    fit: "未経験からSaaS企業の営業職を目指す人",
  },
];

// 厚生労働省「令和7年 賃金構造基本統計調査」一般労働者 職種（小分類）第1表（産業計・企業規模10人以上・男女計）
// 産業の行は 産業大分類 第1表（企業規模10人以上・男女計・学歴計）
const WAGE = [
  { k: "機械器具・通信・システム営業職業従事者（自動車を除く）", age: 42.2, kimatte: 425.6, shoteinai: 387.9, bonus: 1486.8, hl: true },
  { k: "その他の営業職業従事者（ソフトウェア販売の営業を含む）", age: 42.4, kimatte: 426.1, shoteinai: 399.0, bonus: 1493.8, hl: true },
  { k: "金融営業職業従事者", age: 37.1, kimatte: 425.2, shoteinai: 374.9, bonus: 1641.8 },
  { k: "自動車営業職業従事者", age: 39.9, kimatte: 382.4, shoteinai: 347.1, bonus: 1268.3 },
  { k: "保険営業職業従事者", age: 46.8, kimatte: 393.8, shoteinai: 392.0, bonus: 680.3 },
  { k: "【産業】情報通信業（全職種）", age: 40.2, kimatte: 438.8, shoteinai: 406.0, bonus: 1418.5 },
  { k: "【産業】産業計（全職種）", age: 44.4, kimatte: 370.5, shoteinai: 340.6, bonus: 1009.6 },
];
const annual = (kimatte: number, bonus: number) => `約${((kimatte * 12 + bonus) / 10).toFixed(1)}万円`;

// 同 職種 第10表（産業計・企業規模10人以上・男女計）経験年数階級別 所定内給与額・年間賞与その他特別給与額（千円）・労働者数（十人）
const EXP = [
  { k: "0年", sys: [309.2, 302.8, 1605], other: [342.1, 616.1, 8217] },
  { k: "1〜4年", sys: [321.6, 1077.0, 5425], other: [354.1, 1427.6, 24689] },
  { k: "5〜9年", sys: [357.2, 1451.5, 4417], other: [372.1, 1513.4, 15899] },
  { k: "10〜14年", sys: [398.7, 1622.2, 2960], other: [399.1, 1479.3, 9905] },
  { k: "15年以上", sys: [451.9, 1908.0, 9206], other: [461.5, 1764.7, 32030] },
];
const SYS_TOTAL = 23613;
const OTHER_TOTAL = 90741;
const annualS = (shoteinai: number, bonus: number) => `約${((shoteinai * 12 + bonus) / 10).toFixed(1)}万円`;
const share = (v: number, t: number) => ((v / t) * 100).toFixed(1);

const faq = [
  {
    q: "IT営業の求人を探すには、どの転職エージェントを使えばよいですか？",
    a: "当サイトが2026年12月4日に各公式サイトで確認したところ、リクルートエージェントには「IT/通信製品営業」の職種区分があり、ギークリーには「IT営業」の下に受託開発・SaaS・プリセールスの区分がありました。hape Agentは営業職特化、SaaSfieldはSaaS業界の営業職（IS・FS・CS）を主な対象としています。総合型1社と、目的に合う特化型1社を併用し、紹介される求人を比べる方法をおすすめします。",
  },
  {
    q: "未経験からIT営業に転職できますか？",
    a: `SaaSfieldは、SaaS業界の営業職は未経験からの挑戦も多いと説明しています。令和7年 賃金構造基本統計調査では、機械器具・通信・システム営業職業従事者のうち経験年数0年の人は約${share(1605, SYS_TOTAL)}%、ソフトウェア販売の営業を含むその他の営業職業従事者では約${share(8217, OTHER_TOTAL)}%でした（当サイト計算）。経験年数はその職種での経験を指すため、他の職種から移った人もこの中に含まれます。ただし、求人ごとに求められる経験は異なります。`,
  },
  {
    q: "IT営業の年収はどれくらいですか？",
    a: `令和7年 賃金構造基本統計調査（企業規模10人以上）では、機械器具・通信・システム営業職業従事者の年収の目安は${annual(425.6, 1486.8)}、ソフトウェア販売の営業を含むその他の営業職業従事者は${annual(426.1, 1493.8)}で、産業計（全職種）の${annual(370.5, 1009.6)}を上回ります（当サイト計算）。業界別に分けた営業職の値は、e-Statのファイル形式の表では公表されていません。`,
  },
  {
    q: "SaaS営業は統計ではどの職種に分類されますか？",
    a: "厚生労働省の「職種一覧と解説」では、システム営業部員やセールスエンジニアは「機械器具・通信・システム営業職業従事者」に含まれます。一方、ソフトウェア販売営業部員はこの職種から除かれ、「その他の営業職業従事者」に分類されています。SaaS営業の年収を統計で調べる場合は、両方の職種を参照する必要があります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "リクルートエージェント 公式サイト（公開求人・非公開求人の件数）", url: "https://www.r-agent.com/" },
  { label: "リクルートエージェント 求人検索「営業」の職種区分（IT/通信製品営業）", url: "https://www.r-agent.com/job_search/oc-selling/omc-1003/" },
  { label: "ギークリー 公式サイト（職種「営業関連」の求人検索）", url: "https://www.geekly.co.jp/" },
  { label: "hape Agent 公式サイト（求人数・よくある質問）", url: "https://agent.hape.co.jp/" },
  { label: "SaaSfield 公式サイト（株式会社AMIキャリア・会社概要）", url: "https://amic.capoo.jp/lp/saasfield/" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査 一般労働者 職種 第1表「職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査 一般労働者 職種 第10表「職種（小分類）、年齢階級、経験年数階級別所定内給与額及び年間賞与その他特別給与額（産業計）」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421125&fileKind=4" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査 一般労働者 産業大分類 第1表（産業計・情報通信業）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" },
  { label: "厚生労働省 賃金構造基本統計調査「職種一覧と解説」（1345 機械器具・通信・システム営業職業従事者／1349 その他の営業職業従事者）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20210622-detail-08.pdf" },
  { label: "厚生労働省 賃金構造基本統計調査 主な用語の定義（経験年数・年間賞与その他特別給与額）", url: "https://www.mhlw.go.jp/toukei/list/dl/chingin_yougo.pdf" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "IT営業の転職エージェント" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            IT営業の転職エージェント｜営業職の求人を扱う4社を公式サイトで確認・システム営業の年収の目安は約659万円【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${AGENTS.length}社`, l: "IT営業の求人の扱いを公式サイトで確認した転職エージェント" },
              { v: "4,543件", l: "ギークリーの職種「営業関連」の求人（2026年12月4日表示）" },
              { v: annual(425.6, 1486.8), l: "システム営業の年収の目安（10人以上・当サイト計算）" },
              { v: `${share(1605, SYS_TOTAL)}%`, l: "システム営業のうち経験年数0年の人の割合（当サイト計算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            IT営業の求人を探す場合は、<strong>総合型のリクルートエージェント、IT業界特化のギークリー、営業職特化のhape Agent、SaaS業界特化のSaaSfield</strong>の4社が候補になります。
            いずれも公式サイトで、IT・SaaSの営業職の求人や職種区分を扱っていることを確認しました。
            厚生労働省「令和7年 賃金構造基本統計調査」では、システム営業にあたる機械器具・通信・システム営業職業従事者の年収の目安は{annual(425.6, 1486.8)}で、産業計（全職種）の{annual(370.5, 1009.6)}を上回ります（当サイト計算）。
          </p>
          <p className="text-xs text-text-muted mt-3">
            各社の公式サイトと賃金構造基本統計調査の公表内容は、いずれも{CHECKED}に確認しました。年収の目安と割合は当サイトで計算しています。求人件数は日々変動するため、ご利用前に各社公式サイトにて最新情報をご確認ください。
          </p>
        </div>

        <h2>IT営業の求人を扱う転職エージェント4社の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className="p-3 text-left">種類</th>
                <th className="p-3 text-left">IT営業・営業職の扱い（公式サイトの記載）</th>
                <th className="p-3 text-left rounded-tr-lg">求人の規模</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((x) => (
                <tr key={x.name} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold whitespace-nowrap">
                    <Link href={x.href} className="text-teal hover:underline">{x.name}</Link>
                  </td>
                  <td className="p-3 whitespace-nowrap">{x.kind}</td>
                  <td className="p-3">{x.sales}</td>
                  <td className="p-3">{x.scale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各社公式サイトを{CHECKED}に当サイトで確認した内容です。求人件数の数え方は各社で異なり（リクルートエージェントは採用予定数で表示）、横並びで比べられる数値ではありません。
        </p>
        <div className="space-y-4 mb-10">
          {AGENTS.map((x) => (
            <div key={x.name} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.name}（{x.kind}）</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {x.sales} 向いているのは、{x.fit}です。詳しくは<Link href={x.href} className="text-teal font-bold hover:underline">{x.name}の解説ページ</Link>をご覧ください。
              </p>
            </div>
          ))}
        </div>

        <h2>IT営業は統計上どの職種に入るか</h2>
        <p className="mb-4">
          厚生労働省の賃金構造基本統計調査では、IT営業が1つの職種にまとまっていません。同調査の「職種一覧と解説」によると、
          <strong>通信回線営業部員・システム営業部員・セールスエンジニア</strong>は「機械器具・通信・システム営業職業従事者（自動車を除く）」に含まれます。
          一方で<strong>ソフトウェア販売営業部員</strong>はこの職種から除かれ、MRや広告の営業などと同じ「その他の営業職業従事者」に分類されています。
        </p>
        <p className="mb-10">
          SaaSなどソフトウェアの営業を目指す場合は「その他の営業職業従事者」、システム提案や通信回線の営業を目指す場合は「機械器具・通信・システム営業職業従事者」の値が参考になります。
          なお、ギークリーの求人検索でも「営業（受託システム開発・ITコンサルティング）」と「営業（ソフトウェアパッケージ・SaaS）」は別の区分になっています。
        </p>

        <h2>営業職の年収の目安：IT営業と他の営業職の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={th}>平均年齢</th>
                <th className={th}>所定内給与額（月）</th>
                <th className={th}>年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {WAGE.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.hl ? "bg-teal/5 font-bold" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age.toFixed(1)}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.shoteinai.toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.bonus.toLocaleString("ja-JP", { minimumFractionDigits: 1 })}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{annual(x.kimatte, x.bonus)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」一般労働者（民営事業所・企業規模10人以上・男女計）。職種の行は職種（小分類）第1表（産業計）、【産業】の行は産業大分類第1表（学歴計）です。年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが計算したもので、公表値ではありません。
        </p>
        <p className="mb-10">
          システム営業とその他の営業（ソフトウェア販売の営業を含む）の年収の目安はいずれも約660万円で、ほぼ同じ水準です。自動車営業（{annual(382.4, 1268.3)}）や保険営業（{annual(393.8, 680.3)}）を上回っています。
          情報通信業全体（全職種）の目安は{annual(438.8, 1418.5)}です。ただし、職種と業界を掛け合わせた値（例：情報通信業で働く営業職）は、e-Statのファイル形式の表では公表されていません。
          そのため、IT企業の営業職がこの表のとおりの水準であるとは限りません。
        </p>

        <h2>経験年数別の給与：未経験から始めた場合の目安</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">その職種での経験年数</th>
                <th className={th}>システム営業 所定内給与額</th>
                <th className={th}>システム営業 年収の目安</th>
                <th className={th}>その他の営業 所定内給与額</th>
                <th className="p-3 text-right rounded-tr-lg">その他の営業 年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {EXP.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.sys[0].toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{annualS(x.sys[0], x.sys[1])}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.other[0].toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{annualS(x.other[0], x.other[1])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」職種第10表（産業計・企業規模10人以上・男女計）。「システム営業」は機械器具・通信・システム営業職業従事者（自動車を除く）、「その他の営業」はその他の営業職業従事者です。同表にはきまって支給する現金給与額がないため、この表の年収の目安は「所定内給与額×12＋年間賞与その他特別給与額」で当サイトが計算しており、上の表とは計算方法が異なります。
        </p>
        <p className="mb-4">
          経験年数は、調査時点の職種の仕事に従事した年数です。そのため、他の職種からIT営業に移った人も、移った時点から数えます。
          システム営業の所定内給与額は、経験0年の{EXP[0].sys[0]}千円から、15年以上では{EXP[4].sys[0]}千円まで上がります。
          経験0年の年間賞与が低いのは、調査の年間賞与が前年1年間の支給額で、前年の途中に入社した人は在籍期間分しか含まれないためです。
        </p>
        <p className="mb-10">
          経験0年の人は、システム営業の労働者の約{share(EXP[0].sys[2], SYS_TOTAL)}%、その他の営業では約{share(EXP[0].other[2], OTHER_TOTAL)}%でした（当サイト計算）。
          転職の初年度は、前職の営業経験がどこまで評価されるかで提示額が変わります。転職エージェントには、前職の営業で扱った商材・顧客・成果の数値を伝えると、提示額の根拠を確認しやすくなります。
        </p>

        <h2>IT営業の転職でエージェントを選ぶときに確認すること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "目指す営業の種類を先に決める", d: "受託開発やシステム提案の営業、SaaSなどソフトウェアの営業、プリセールス（技術面から提案を支える職種）では、求められる知識が異なります。ギークリーのように区分を分けて求人を検索できるサービスでは、区分ごとの求人数を見てから面談に臨むと、希望を具体的に伝えられます。" },
            { t: "総合型と特化型を組み合わせる", d: "総合型は営業職全体の求人が多く、他業界の営業と条件を比べられます。特化型は業界やポジションの違いに詳しい担当者に相談できます。当サイトでは、総合型1社と、目的に合う特化型1社の併用をおすすめしています。" },
            { t: "未経験可の求人かどうかを確かめる", d: "SaaSfieldは、SaaS業界の営業職は未経験からの挑戦も多い一方で、ポジションやプロダクトごとに求められる適性が異なると説明しています。応募前に、求人の必須経験と、前職の経験のうち評価されるものを担当者に確認することをおすすめします。" },
            { t: "給与は月給と賞与に分けて比べる", d: "上の統計では、営業職の年収のうち2割強を年間賞与が占めています。インセンティブ（成果報酬）の有無と支給実績を含め、提示額の内訳を内定時に確認してください。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <p className="mb-10">
          エンジニア職としてIT業界へ転職する場合は<Link href="/type/it-engineer/" className="text-teal font-bold hover:underline">ITエンジニアにおすすめの転職エージェント</Link>を、エージェントへの希望の伝え方は<Link href="/knowledge/agent-briefing/" className="text-teal font-bold hover:underline">転職エージェントに何をどう伝えるか</Link>をご覧ください。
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
          <li><Link href="/knowledge/eigyo-agent/" className="text-teal font-bold hover:underline">営業職の転職エージェント（分野別の求人数）</Link></li>
          <li><Link href="/knowledge/jutaku-teate-ranking/" className="text-teal font-bold hover:underline">住宅手当の産業別ランキング</Link></li>
          <li><Link href="/knowledge/hoikushi-igyoshu-tenshoku/" className="text-teal font-bold hover:underline">保育士から異業種への転職</Link></li>
          <li><Link href="/review/hape-agent/" className="text-teal font-bold hover:underline">hape Agent（営業職特化）の評判・特徴</Link></li>
          <li><Link href="/review/saasfield/" className="text-teal font-bold hover:underline">SaaSfield（SaaS業界特化）の口コミ・評判</Link></li>
          <li><Link href="/review/geekly/" className="text-teal font-bold hover:underline">ギークリーの評判</Link></li>
          <li><Link href="/review/recruit-agent/" className="text-teal font-bold hover:underline">リクルートエージェントの評判</Link></li>
          <li><Link href="/knowledge/it-kigyo-miwakekata/" className="text-teal font-bold hover:underline">入ってはいけないIT企業の見分け方</Link></li>
          <li><Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link></li>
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
