import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/biyoshi-yametai/" },
  title: "美容師を辞めたいときに確認すること｜理容・美容師の約半数が経験5年未満・経験年数別の給与と転職で使える公的制度【厚生労働省の統計】",
  description:
    "美容師を辞めたいと感じたときに確認したい事実を、厚生労働省「賃金構造基本統計調査（令和7年）」「衛生行政報告例（令和7年度）」と美容師法でまとめました。理容・美容師の経験年数別の所定内給与（0年21.37万円→10〜14年40.12万円）、全職種との比較、従業美容師数の推移、教育訓練給付などの公的制度を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "美容師を辞めたいときに確認すること｜理容・美容師の約半数が経験5年未満",
    description: "賃金構造基本統計調査と衛生行政報告例から、美容師の給与と働く人の数を確認しています。",
  },
};

const CHECKED = "2026年12月2日";

// 厚生労働省「令和7年 賃金構造基本統計調査」職種（小分類）第1表 理容・美容師（一般労働者・企業規模10人以上・男女計）
const BIYO = { age: 30.0, tenure: 6.8, hours: 175, overtime: 6, kimatte: 314.9, shoteinai: 303.1, bonus: 106.4, workers: 4967 };
const BIYO_M = { age: 31.5, tenure: 8.6, shoteinai: 349.9, bonus: 138.2, workers: 1653 };
const BIYO_F = { age: 29.2, tenure: 5.9, shoteinai: 279.7, bonus: 90.5, workers: 3314 };
// 同 産業大分類 第1表 産業計（男女計・学歴計・企業規模計）
const ALL = { age: 44.4, tenure: 12.7, kimatte: 370.5, shoteinai: 340.6, bonus: 1009.6 };
// 同 企業規模5〜9人 第4表 理容・美容師（男女計）
const SMALL = { age: 35.5, tenure: 10.3, kimatte: 285.8, shoteinai: 278.9, bonus: 81.0, workers: 1355 };
// 同 第10表 経験年数別（企業規模計・男女計）所定内給与額（千円）・年間賞与（千円）・労働者数（十人）
const EXP = [
  { k: "0年", s: 213.7, b: 4.7, n: 671 },
  { k: "1〜4年", s: 237.9, b: 48.7, n: 1745 },
  { k: "5〜9年", s: 338.6, b: 120.4, n: 1150 },
  { k: "10〜14年", s: 401.2, b: 163.5, n: 523 },
  { k: "15年以上", s: 396.1, b: 246.3, n: 878 },
];
const expTotal = EXP.reduce((a, x) => a + x.n, 0);
const under5 = ((EXP[0].n + EXP[1].n) / expTotal) * 100;
// 同 第5表 年齢階級別 20〜24歳の労働者数（十人）
const AGE2024 = 2123;

// 年収の目安（当サイト計算）＝きまって支給する現金給与額×12＋年間賞与
const annual = (kimatte: number, bonus: number) => kimatte * 12 + bonus;
const man = (thousand: number) => `約${(thousand / 10).toFixed(1)}万円`;

// 厚生労働省「衛生行政報告例（令和7年度）」付表-1 美容所数・従業美容師数（各年度末）
const TREND = [
  { y: "平成27年度", shops: 240299, people: 504698 },
  { y: "令和元年度", shops: 254422, people: 542089 },
  { y: "令和3年度", shops: 264223, people: 561475 },
  { y: "令和5年度", shops: 274070, people: 579768 },
  { y: "令和6年度", shops: 277752, people: 588291 },
  { y: "令和7年度", shops: 281687, people: 596942 },
];
// 理容師美容師試験研修センター 美容師の新規免許登録件数
const NEW_LICENSE = [
  { y: "令和4年度", v: 17876 },
  { y: "令和5年度", v: 18329 },
  { y: "令和6年度", v: 18337 },
  { y: "令和7年度", v: 19261 },
];

const faq = [
  {
    q: "美容師の平均年収はいくらですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」では美容師単独の値は公表されておらず、「理容・美容師」としての集計です。企業規模10人以上の一般労働者の平均は、きまって支給する現金給与額が月${BIYO.kimatte}千円、年間賞与が${BIYO.bonus}千円で、年収に換算すると${man(annual(BIYO.kimatte, BIYO.bonus))}です（当サイト計算）。全職種の平均（${man(annual(ALL.kimatte, ALL.bonus))}）より約${((annual(ALL.kimatte, ALL.bonus) - annual(BIYO.kimatte, BIYO.bonus)) / 10).toFixed(0)}万円低い水準です。`,
  },
  {
    q: "美容師を辞める人は多いのですか？",
    a: `美容師だけの離職率を示す公的統計は見当たりませんでした。参考として、同調査で理容・美容師の平均勤続年数は${BIYO.tenure}年（全職種${ALL.tenure}年）、経験年数5年未満の人が約${Math.round(under5)}%を占めます。一方、衛生行政報告例では従業美容師数は令和7年度末に${TREND[5].people.toLocaleString("ja-JP")}人で、毎年増えています。`,
  },
  {
    q: "美容師を続けると給料は上がりますか？",
    a: `理容・美容師の経験年数別の所定内給与額は、0年が${EXP[0].s}千円、1〜4年が${EXP[1].s}千円、5〜9年が${EXP[2].s}千円、10〜14年が${EXP[3].s}千円です（令和7年 賃金構造基本統計調査 第10表）。経験5年前後で大きく上がる傾向がありますが、同じ人を追跡した値ではなく、各経験年数の人の平均である点に注意が必要です。`,
  },
  {
    q: "美容師から転職するときに使える公的制度はありますか？",
    a: "雇用保険に加入していた人は、厚生労働大臣が指定した講座の受講費用の一部が支給される教育訓練給付金を使える場合があります。雇用保険を受給できない人は、無料の職業訓練を受けながら月10万円の職業訓練受講手当を受け取れる求職者支援制度の対象になる場合があります。いずれも住所を管轄するハローワークが窓口です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 令和7年賃金構造基本統計調査 職種（小分類）第1表「職種(小分類)、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4" },
  { label: "e-Stat 令和7年賃金構造基本統計調査 職種 第5表（年齢階級別）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4" },
  { label: "e-Stat 令和7年賃金構造基本統計調査 職種 第10表（経験年数階級別）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421125&fileKind=4" },
  { label: "e-Stat 令和7年賃金構造基本統計調査（企業規模5〜9人）第4表", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420922&fileKind=4" },
  { label: "e-Stat 令和7年賃金構造基本統計調査 産業大分類 第1表（産業計）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" },
  { label: "e-Stat 衛生行政報告例（令和7年度）付表-1「興行場・旅館業・公衆浴場・理容－美容所・クリーニング業数，年次別」", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040516297" },
  { label: "e-Gov法令検索 美容師法（昭和32年法律第163号）", url: "https://laws.e-gov.go.jp/law/332AC1000000163" },
  { label: "理容師美容師試験研修センター 美容師国家試験 過去の試験結果", url: "https://www.rbc.or.jp/exam/past_result/" },
  { label: "理容師美容師試験研修センター 新規免許登録件数", url: "https://www.rbc.or.jp/license/newregist_number/" },
  { label: "厚生労働省 教育訓練給付制度", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/kyouiku.html" },
  { label: "厚生労働省 求職者支援制度", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyushokusha_shien/index.html" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "美容師を辞めたいとき" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            美容師を辞めたいときに確認すること｜理容・美容師の約半数が経験5年未満・経験年数別の給与と転職で使える公的制度【厚生労働省の統計】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: man(annual(BIYO.kimatte, BIYO.bonus)), l: "理容・美容師の年収の目安（10人以上・当サイト計算）" },
              { v: `${BIYO.tenure}年`, l: `平均勤続年数（全職種 ${ALL.tenure}年）` },
              { v: `約${Math.round(under5)}%`, l: "経験年数5年未満の人の割合" },
              { v: `${TREND[5].people.toLocaleString("ja-JP")}人`, l: "従業美容師数（令和7年度末）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            美容師を辞めたいと感じたときは、<strong>今の給与が経験年数に対して平均と比べてどうか、続けた場合にどこまで上がる見込みがあるかを統計で確かめてから判断する</strong>ことをおすすめします。
            厚生労働省「令和7年 賃金構造基本統計調査」では、理容・美容師（企業規模10人以上）の平均年齢は{BIYO.age.toFixed(1)}歳、平均勤続年数は{BIYO.tenure}年で、経験5年未満の人が約{Math.round(under5)}%を占めます。
            所定内給与額は経験0年の{EXP[0].s}千円から、5〜9年で{EXP[2].s}千円、10〜14年で{EXP[3].s}千円と、経験5年前後を境に高くなっています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            賃金構造基本統計調査・衛生行政報告例・美容師法・試験研修センターの公表値は、いずれも{CHECKED}に公表元で確認しました。年収の目安と割合は当サイトで計算しています。
          </p>
        </div>

        <h2>理容・美容師の給与を全職種と比べると</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={th}>平均年齢</th>
                <th className={th}>勤続年数</th>
                <th className={th}>所定内給与額（月）</th>
                <th className={th}>年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {[
                { k: "理容・美容師（10人以上・男女計）", ...BIYO },
                { k: "　うち男性", ...BIYO_M, kimatte: undefined },
                { k: "　うち女性", ...BIYO_F, kimatte: undefined },
                { k: "理容・美容師（5〜9人・男女計）", ...SMALL },
                { k: "全職種（産業計・男女計）", ...ALL },
              ].map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age.toFixed(1)}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.shoteinai}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.bonus}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.kimatte ? man(annual(x.kimatte, x.bonus)) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」（一般労働者・民営事業所）。職種小分類では「理容・美容師」として集計され、美容師だけの値は公表されていません。年収の目安は「きまって支給する現金給与額（残業代などを含む）×12＋年間賞与その他特別給与額」で当サイトが計算したもので、公表値ではありません。
        </p>
        <p className="mb-10">
          理容・美容師（10人以上）の年収の目安は{man(annual(BIYO.kimatte, BIYO.bonus))}で、全職種の{man(annual(ALL.kimatte, ALL.bonus))}を下回ります。差が大きいのは賞与で、理容・美容師の年間賞与{BIYO.bonus}千円は全職種（{ALL.bonus}千円）の約{Math.round((BIYO.bonus / ALL.bonus) * 100)}%です。
          ただし平均年齢が全職種より14歳以上若いことも差の一因です。従業者5〜9人の事業所では所定内給与額が{SMALL.shoteinai}千円で、10人以上の事業所より低くなっています。
          なお、賃金構造基本統計調査は原則として従業者5人以上の事業所が対象で、個人経営の小規模サロンや業務委託・フリーランスで働く美容師の収入は含まれていません。
        </p>

        <h2>経験年数別の給与：辞める前に確かめたい「5年」の差</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">経験年数</th>
                <th className={th}>所定内給与額（月）</th>
                <th className={th}>年間賞与</th>
                <th className={th}>労働者数</th>
                <th className="p-3 text-right rounded-tr-lg">構成比</th>
              </tr>
            </thead>
            <tbody>
              {EXP.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.s}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.b}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{(x.n * 10).toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.n / expTotal) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」職種 第10表（理容・美容師・企業規模計（10人以上）・男女計）。労働者数は推計値（十人単位）を人に換算、構成比は当サイト計算です。
        </p>
        <p className="mb-10">
          経験1〜4年の所定内給与額{EXP[1].s}千円に対し、5〜9年は{EXP[2].s}千円で、月に約{Math.round(EXP[2].s - EXP[1].s)}千円高くなっています。年齢別に見ても、20〜24歳は理容・美容師全体の約{Math.round((AGE2024 / BIYO.workers) * 100)}%を占め、所定内給与額は224.9千円です（第5表）。
          この数値は経験年数ごとの人の平均で、同じ人が続けた場合の給与の伸びを示すものではありません。経験を積んだ人ほど給与の高い店舗に移っている、給与が上がらない人ほど早く辞めている、といった影響も含まれます。
          今の給与を同じ経験年数の平均と比べ、今の職場で上がる見込みがあるかを確かめることが、辞めるかどうかを考える材料になります。
        </p>

        <h2>美容師として働く人の数は増え続けている</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度末</th>
                <th className={th}>美容所数</th>
                <th className="p-3 text-right rounded-tr-lg">従業美容師数</th>
              </tr>
            </thead>
            <tbody>
              {TREND.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.shops.toLocaleString("ja-JP")}施設</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.people.toLocaleString("ja-JP")}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「衛生行政報告例（令和7年度）」付表-1（2026年10月27日公表）。従業美容師数は美容所で働く美容師の数で、美容師免許の保有者数ではありません。
        </p>
        <p className="mb-10">
          美容所数・従業美容師数はともに増え続けており、令和7年度末の従業美容師数は平成27年度末より{(TREND[5].people - TREND[0].people).toLocaleString("ja-JP")}人多い{TREND[5].people.toLocaleString("ja-JP")}人です。
          美容師の新規免許登録件数は{NEW_LICENSE.map((x) => `${x.y} ${x.v.toLocaleString("ja-JP")}件`).join("、")}で（理容師美容師試験研修センター）、毎年約1.8万〜1.9万人が新たに免許を得ています。
          美容師国家試験は直近の春の回（第53回・令和7年度）で受験者19,850人・合格者17,273人（合格率87.0%）でした。
          辞めた後に美容師に戻る場合も、免許は有効なまま使えます。美容師法では、美容師が常時2人以上いる美容所には管理美容師（免許取得後3年以上の実務経験と講習の修了が要件）を置く必要があり（第12条の3）、将来の独立を考える場合は実務年数も目安になります。
        </p>

        <h2>辞めるかどうかを考えるときの確認事項</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "給与を同じ経験年数の平均と比べる", d: `上の表で、自分の経験年数の所定内給与額と比べます。経験1〜4年の平均は${EXP[1].s}千円です。歩合給や指名料の割合が大きい店舗では月ごとの変動も含めて比べる必要があります。` },
            { t: "労働時間と休日を確かめる", d: `理容・美容師の所定内実労働時間は月${BIYO.hours}時間、超過実労働時間は月${BIYO.overtime}時間です（令和7年 賃金構造基本統計調査）。営業時間外の練習やミーティングが労働時間として扱われているかは、勤務先の就業規則や雇用契約で確認できます。` },
            { t: "雇用か業務委託かを確かめる", d: "業務委託で働いている場合は雇用保険や労働基準法の適用が雇用契約と異なり、退職時の手続きや失業給付の扱いも変わります。契約書の形態を先に確認しておくと、辞めた後の生活設計が立てやすくなります。" },
            { t: "美容の仕事を続けるか、職種を変えるかを分けて考える", d: "今の店舗が合わないのか、美容師という仕事が合わないのかで、選択肢は大きく変わります。職種を変える場合は、接客やカウンセリングの経験を整理して応募書類に書けるようにしておくと準備が進めやすくなります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>美容師から転職するときに使える公的制度</h2>
        <ul className="mb-4">
          <li><strong>教育訓練給付金</strong>：厚生労働大臣が指定する講座の受講費用の一部が支給されます。一般教育訓練は経費の20%（上限10万円）、特定一般教育訓練は40%（上限20万円・資格取得等をして修了後1年以内に就職すると50%・上限25万円）、専門実践教育訓練は50%（年間上限40万円・資格取得等をして就職すると70%、さらに賃金が5%以上上がると80%）です。雇用保険の加入期間などの要件があります。</li>
          <li><strong>求職者支援制度</strong>：雇用保険を受給できない人が、無料の職業訓練を受けながら、本人収入が月8万円以下などの要件を満たすと月10万円の職業訓練受講手当を受け取れます。</li>
        </ul>
        <p className="mb-10">
          いずれも住所を管轄するハローワークが窓口です（厚生労働省 教育訓練給付制度・求職者支援制度のページ、{CHECKED}確認）。
          異業種への転職を考える場合は、<Link href="/age/20s/" className="text-teal font-bold hover:underline">20代向けの転職エージェント</Link>で未経験から応募できる求人を紹介してもらう方法もあります。
          退職の進め方は<Link href="/knowledge/kaisha-yamekata/" className="text-teal font-bold hover:underline">会社の辞め方</Link>、辞める時期の考え方は<Link href="/knowledge/shigoto-yamedoki/" className="text-teal font-bold hover:underline">仕事の辞めどき</Link>にまとめています。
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
          <li><Link href="/knowledge/kaisha-yamekata/" className="text-teal font-bold hover:underline">会社の辞め方</Link></li>
          <li><Link href="/knowledge/shigoto-yamedoki/" className="text-teal font-bold hover:underline">仕事の辞めどき</Link></li>
          <li><Link href="/knowledge/kyoin-yametai/" className="text-teal font-bold hover:underline">教員を辞めたいときに確認すること</Link></li>
          <li><Link href="/knowledge/komuin-yametai/" className="text-teal font-bold hover:underline">公務員を辞めたいとき</Link></li>
          <li><Link href="/knowledge/tedori-13man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り13万円の一人暮らし</Link></li>
          <li><Link href="/knowledge/agent-urajijo/" className="text-teal font-bold hover:underline">転職エージェントの裏事情（手数料と規制）</Link></li>
          <li><Link href="/age/20s/" className="text-teal font-bold hover:underline">20代の転職エージェント比較</Link></li>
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
