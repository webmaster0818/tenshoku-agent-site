import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/mitsubishi-estate-dai2-shinsotsu/" },
  title: "三菱地所に第二新卒で入れる？新卒採用は「就業経験がある方は対象外」・キャリア採用は総合職で就業経験3年以上【公式募集要項で確認】",
  description:
    "三菱地所に第二新卒で入れるかを、2028年卒の新卒採用とキャリア採用の募集要項、ESGデータ、有価証券報告書で確認しました。職種別の応募条件、公開求人9件の内容、新卒・中途の採用人数を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "三菱地所に第二新卒で入れる？職種別の応募条件を公式募集要項で確認",
    description: "新卒採用は就業経験のある既卒者が対象外です。キャリア採用は総合職・デジタル専任職が就業経験3年以上、業務職が4年以上です。",
  },
};

const CHECKED = "2026年12月15日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 三菱地所 ESGデータ（社会）「新規雇用者」
const HIRES = [
  { y: "2025年度", fresh: 43, mid: 45 },
  { y: "2024年度", fresh: 48, mid: 46 },
  { y: "2023年度", fresh: 56, mid: 48 },
  { y: "2022年度", fresh: 42, mid: 52 },
  { y: "2021年度", fresh: 47, mid: 45 },
];
const pct = (a: number, b: number) => ((a / (a + b)) * 100).toFixed(1);

const ROUTES = [
  {
    k: "新卒採用 総合職（2028年卒 一般選考）",
    cond: "「2028年3月までの間に四年制大学・大学院を卒業・修了見込みの方」。「既卒で現在就業中または就業経験がある方は対象外です」",
    exp: "就業経験がある方は対象外（大学・大学院入学前の1年未満の就業経験は対象）",
    pay: "学部卒 月330,000円／院卒 月360,000円（2028年4月入社）",
  },
  {
    k: "キャリア採用 総合職",
    cond: "日本・海外の四年制大学・大学院を卒業していること、「就業経験3年以上の方」など",
    exp: "就業経験3年以上",
    pay: "学部 月給330,000円・院了 月給360,000円（2027年4月新卒初任給実績）。経験・年齢等を考慮して決定",
  },
  {
    k: "キャリア採用 業務職",
    cond: "四年制大学・大学院を卒業していること、「就業経験4年以上の方」など。勤務地は東京・横浜で転勤なし",
    exp: "就業経験4年以上",
    pay: "月給240,000円以上",
  },
  {
    k: "キャリア採用 デジタル専任職",
    cond: "「就業経験3年以上の方」。求人ごとに必須の実務経験あり",
    exp: "就業経験3年以上",
    pay: "年収 応相談",
  },
];

const faq = [
  {
    q: "三菱地所の新卒採用に第二新卒は応募できますか？",
    a: "就業経験がある方は応募できません。2028年卒の新卒採用（総合職）の募集対象には「既卒で現在就業中または就業経験がある方は対象外です」と書かれています。例外は、留学時のギャップイヤーを考慮した「大学・大学院入学前に1年未満の就業経験を有する方」だけです。グローバル選考も同じ条件です（2026年12月15日確認）。",
  },
  {
    q: "社会人1〜2年目で三菱地所のキャリア採用に応募できますか？",
    a: "公式の募集要項では応募できません。キャリア採用の応募条件は、総合職とデジタル専任職が「就業経験3年以上の方」、業務職が「就業経験4年以上の方」です。キャリア採用サイト・デジタル専任職サイト・採用管理システム（HRMOS）の公開求人のいずれにも「第二新卒」「ポテンシャル」「未経験」の記載はありませんでした。",
  },
  {
    q: "三菱地所のキャリア採用はいつ募集していますか？",
    a: "総合職・業務職のキャリア採用は時期を決めて募集しています。2026年は8月4日にプレエントリーを開始し、9月28日17時に締め切りました。2026年12月15日時点では、総合職のエントリーフォームは「募集受付は終了しました」、業務職は「現在業務職採用の募集を行っておりません」と表示されています。デジタル専任職と技術者はHRMOSで個別に募集しています。",
  },
  {
    q: "三菱地所は中途採用を多く行っていますか？",
    a: "三菱地所のESGデータでは、2025年度の新規雇用者88人のうち新卒採用が43人、中途採用が45人です。中途採用の割合は約51.1%で、2022年度以降は中途採用が新規雇用者のおおむね半数を占めています（当サイト計算）。「正規雇用労働者の中途採用比率」という名称の公表値は、公式サイトと有価証券報告書に見当たりませんでした。",
  },
  {
    q: "三菱地所の平均年収はいくらですか？",
    a: "三菱地所の有価証券報告書（第122期・2026年3月31日現在）では、提出会社の平均年間給与は17,593,300円（1,729人・平均年齢42歳6か月・平均勤続年数16年4か月）です。この期から集計基準が「就業人員」から「正社員（当社から社外への出向者を含む）」に変わっており、新しい基準による前期の値は1,680万円と注記されています。前期の有価証券報告書の13,478,300円（就業人員ベース）とは直接比較できません。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "三菱地所 新卒採用 募集要項（2028年卒）", url: "https://fresh.mec.co.jp/recruit/recruit-information.html" },
  { label: "三菱地所 新卒採用 グローバル選考", url: "https://fresh.mec.co.jp/global/global-recruit.html" },
  { label: "三菱地所 キャリア採用 総合職 募集要項", url: "https://career.mec.co.jp/recruit_sougou/" },
  { label: "三菱地所 キャリア採用 業務職 募集要項", url: "https://career.mec.co.jp/recruit_gyoumu/" },
  { label: "三菱地所 デジタル専任職 募集要項", url: "https://career.mec.co.jp/dx/recruit/application.html" },
  { label: "三菱地所 求人一覧（HRMOS）", url: "https://hrmos.co/pages/mec/jobs" },
  { label: "三菱地所 ESGデータ（社会）", url: "https://mec.disclosure.site/j/sustainability/activities/esg-data/social/" },
  { label: "三菱地所 有価証券報告書 第122期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBLA.pdf" },
  { label: "三菱地所 有価証券報告書 第121期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VYRJ.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "三菱地所に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            三菱地所に第二新卒で入れる？新卒採用は「就業経験がある方は対象外」・キャリア採用は総合職で就業経験3年以上【公式募集要項で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "対象外", l: "就業経験のある既卒者の新卒採用（2028年卒）" },
              { v: "3年以上", l: "キャリア採用 総合職・デジタル専任職の就業経験" },
              { v: "0件", l: "公開求人のうち「第二新卒」「未経験」の記載" },
              { v: "45人", l: "中途採用（2025年度・新卒採用は43人）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            三菱地所の2028年卒の新卒採用（総合職）は、<strong>「既卒で現在就業中または就業経験がある方は対象外」</strong>です。キャリア採用は、総合職とデジタル専任職が<strong>「就業経験3年以上」</strong>、業務職が<strong>「就業経験4年以上」</strong>を応募条件としています。
            このため、社会人経験が3年に満たない第二新卒の方が応募できる募集枠は、{CHECKED}時点の公式の募集要項には見当たりませんでした。就業経験が3年に達してからキャリア採用に応募するのが、公式の条件に沿った入口です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            三菱地所の新卒・キャリア採用サイト、採用管理システム（HRMOS）、ESGデータ、有価証券報告書は、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>新卒採用とキャリア採用の応募条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">募集</th>
                <th className="p-3 text-left">応募条件（抜粋）</th>
                <th className="p-3 text-left">就業経験</th>
                <th className="p-3 text-left rounded-tr-lg">給与</th>
              </tr>
            </thead>
            <tbody>
              {ROUTES.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3 text-text-secondary">{x.cond}</td>
                  <td className="p-3">{x.exp}</td>
                  <td className="p-3">{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※三菱地所 新卒採用 募集要項、キャリア採用 総合職・業務職 募集要項、デジタル専任職 募集要項（{CHECKED}確認）。新卒採用サイトに掲載されている募集は総合職だけで、新卒の業務職の募集は見当たりませんでした。採用予定数は記載がありません。</p>
        <p className="mb-10">
          新卒採用の募集要項は、卒業後の年数ではなく<strong>就業経験の有無</strong>で対象を分けています。卒業後に一度でも就職した方は、退職後であっても新卒採用の対象外です。
          新卒採用のよくある質問はログインが必要なマイページ内にあり、当サイトでは内容を確認できませんでした。
          キャリア採用の総合職の応募条件には、ほかに「2025年8月以降のキャリア総合職採用にて、書類選考以降で不合格となっていない方」があり、再応募にも制限があります。総合職の勤務地は「限定はできません」、業務職は東京・横浜で転勤がありません。
          同じ大手デベロッパーの条件は<Link href="/knowledge/mitsui-fudosan-dai2-shinsotsu/" className={link}>三井不動産に第二新卒で入れるか</Link>で確認しています。
        </p>

        <h2>公開求人9件の内容（{CHECKED}時点）</h2>
        <p className="mb-4">
          採用管理システム（HRMOS）の三菱地所の求人一覧には10件が掲載されていました。うち1件は、すぐに応募しない方向けの「キャリア登録」の窓口で、求人は次の9件です。
        </p>
        <ul className="mb-4">
          <li>デジタル専任職（DX推進一部・二部）6件：アプリケーション系業務のPM、セキュリティ計画立案、ITインフラ基盤構築のPM、プロダクトマネージャー、SoEアプリケーション開発、デジタルマーケティング</li>
          <li>技術者2件：ビル営業部の電気設備・機械設備関連技術、建築関連技術（一級建築士が必須）</li>
          <li>契約社員1件：三菱一号館美術館の展覧会マネジメント（一般企業での業務経験とビジネスレベルの英語力が必須）</li>
        </ul>
        <p className="mb-10">
          求人本文で経験年数を数字で示していたのは、ITインフラのPM担当の「インフラの要件定義/設計/構築/運用経験（5年以上）」（選択式の要件の1つ）だけで、ほかの8件は実務経験の内容を必須としています。デジタル専任職6件には、募集要項の「就業経験3年以上」も別にかかります。
          9件とも「第二新卒」「ポテンシャル」「未経験」「既卒」の記載はなく、想定年収は「応相談」などで金額の記載がありませんでした。総合職・業務職のキャリア採用（2026年8月4日〜9月28日のプレエントリー）は{CHECKED}時点で受付を終えています。
        </p>

        <h2>新卒採用と中途採用の人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">新卒採用</th>
                <th className="p-3 text-right">中途採用</th>
                <th className="p-3 text-right rounded-tr-lg">中途の割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.fresh}人</td>
                  <td className="p-3 text-right">{x.mid}人</td>
                  <td className="p-3 text-right">{pct(x.mid, x.fresh)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※三菱地所 ESGデータ（社会）「新規雇用者（新卒＋中途採用）」（{CHECKED}確認）。中途の割合は中途採用÷（新卒採用＋中途採用）で当サイトが計算した値で、法定の「正規雇用労働者の中途採用比率」とは定義が異なる可能性があります。2026年度は年度初めの新卒採用者数（47人）だけが記載されています。</p>
        <p className="mb-10">
          三菱地所の採用は新卒・中途とも年40〜50人台で、2022年度以降は中途採用が新規雇用者のおおむね半数です。2025年度の新規雇用者のうち20代までは56.8%、30〜40代は42.0%でした。
          一方で、キャリア採用の応募条件は就業経験3年以上のため、中途で入社する方は少なくとも社会人4年目以降の方です。
        </p>

        <h2>平均年収（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業年度</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">第122期（2026年3月31日現在・正社員ベース）</td>
                <td className="p-3 text-right whitespace-nowrap">{n(1729)}人</td>
                <td className="p-3 text-right whitespace-nowrap">42歳6か月</td>
                <td className="p-3 text-right whitespace-nowrap">16年4か月</td>
                <td className="p-3 text-right whitespace-nowrap">{n(17593300)}円</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">第121期（2025年3月31日現在・就業人員ベース）</td>
                <td className="p-3 text-right whitespace-nowrap">{n(1242)}人</td>
                <td className="p-3 text-right whitespace-nowrap">40歳6か月</td>
                <td className="p-3 text-right whitespace-nowrap">13年11か月</td>
                <td className="p-3 text-right whitespace-nowrap">{n(13478300)}円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※三菱地所 有価証券報告書「提出会社の状況」。第122期は基準を「従来の就業人員から正社員（当社から社外への出向者を含む）」に変更しており、同期の就業人員数は1,286人です。新しい基準による2024年度（2025年3月期）の平均年間給与は1,680万円と注記されています。平均年間給与は賞与及び基準外賃金を含みます。</p>
        <p className="mb-10">
          集計基準が変わったため、2期の平均年間給与をそのまま比べることはできません。同じ基準で比べると、1,680万円から17,593,300円へ4.7%の増加です。
          不動産会社の年収比較は<Link href="/company/fudosan-salary/" className={link}>不動産デベロッパーの年収ランキング</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/knowledge/mitsui-fudosan-dai2-shinsotsu/" className={link}>三井不動産に第二新卒で入れるか</Link></li>
          <li><Link href="/company/mitsui-fudosan/" className={link}>三井不動産への転職ガイド</Link></li>
          <li><Link href="/company/fudosan-salary/" className={link}>不動産デベロッパーの年収ランキング</Link></li>
          <li><Link href="/knowledge/jutaku-eigyo-yametoke/" className={link}>住宅営業はやめとけと言われる理由</Link></li>
          <li><Link href="/knowledge/ajinomoto-dai2-shinsotsu/" className={link}>味の素に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/kddi-dai2-shinsotsu/" className={link}>KDDIに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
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
