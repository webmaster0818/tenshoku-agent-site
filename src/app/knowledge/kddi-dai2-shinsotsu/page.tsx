import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kddi-dai2-shinsotsu/" },
  title: "KDDIに第二新卒で入れる？新卒採用は「既卒者も応募可。就業経験は問わない」・キャリア採用114件の必須経験年数【公式採用ページで確認】",
  description:
    "KDDIに第二新卒で入れるかを、2028年度新卒採用の募集要項、キャリア採用の公開求人114件、ESGデータ、有価証券報告書で確認しました。応募資格、初任給、30歳未満の中途採用人数、平均年収を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "KDDIに第二新卒で入れる？新卒採用の応募資格とキャリア採用114件を確認",
    description: "新卒採用は既卒者も就業経験を問わず応募できます。キャリア採用は114件中71件が経験年数を必須としています。",
  },
};

const CHECKED = "2026年12月15日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// KDDI ESGデータ（社会・単体）採用
const HIRES = [
  { y: "2021年度", fresh: 268, mid: 167, u30: 44 },
  { y: "2022年度", fresh: 254, mid: 245, u30: 56 },
  { y: "2023年度", fresh: 299, mid: 385, u30: 113 },
  { y: "2024年度", fresh: 308, mid: 215, u30: 51 },
  { y: "2025年度", fresh: 267, mid: 217, u30: 52 },
];
const pct = (a: number, b: number) => ((a / (a + b)) * 100).toFixed(1);

// キャリア採用 公開求人114件の必須経験年数（最小値）
const YEARS = [
  { k: "1年以上", v: 1 },
  { k: "2年以上", v: 19 },
  { k: "3年以上", v: 42 },
  { k: "4年以上", v: 1 },
  { k: "5年以上", v: 8 },
];

const YUHO = [
  { k: "第42期（2026年3月31日現在）", emp: 9891, age: 42.3, tenure: 16.4, salary: 10510939 },
  { k: "第41期（2025年3月31日現在）", emp: 9483, age: 42.0, tenure: 16.4, salary: 10183458 },
];

const faq = [
  {
    q: "KDDIの新卒採用に第二新卒は応募できますか？",
    a: "応募できます。2028年度新卒採用の募集要項では、応募資格を「2028年3月までに大学、大学院、高専を卒業（見込み）もしくは修了（見込み）の方」とし、「※既卒者も応募可。就業経験は問わない」と明記しています。卒業後の年数の上限は記載がありません。採用サイトでも「既卒者の方も応募可能です」「就業経験は問いません」を新卒採用の特徴として挙げています（2026年12月15日確認）。",
  },
  {
    q: "KDDIの新卒採用に社会人経験は有利になりますか？",
    a: "一部のコースでは、職務経験が応募要件の例として挙がっています。ネットワークインフラコースは「ネットワーク機器を扱う企業・団体でネットワークエンジニアとして業務経験を有する方」、アプリケーションエンジニアコースは「企業、非営利団体でエンジニアとしての業務経験を有する方」、セキュリティコースは「企業・団体でセキュリティ関連の業務経験を有する方」を挙げています。新卒採用の初任給には、スキル・経験に応じた個別の加算制度もあります。",
  },
  {
    q: "KDDIのキャリア採用に第二新卒向けの求人はありますか？",
    a: "2026年12月15日時点で応募システムに掲載されていたキャリア採用の求人114件に、「第二新卒」と書かれた求人はありませんでした。71件が「2年以上」「3年以上」など必須の経験年数を示しており、最も多いのは3年以上（42件）です。資格があれば実務未経験でも応募できる求人は、グループ会社の財務会計・経営管理担当（公認会計士・税理士・中小企業診断士など）の1件でした。",
  },
  {
    q: "KDDIは20代の中途採用を行っていますか？",
    a: "KDDIのESGデータでは、2025年度の中途採用217人のうち30歳未満は52人（約24%）です。2023年度は中途採用385人のうち113人が30歳未満でした。年齢別の人数は公表されていますが、社会人経験の年数別の内訳はありません。",
  },
  {
    q: "KDDIの平均年収はいくらですか？",
    a: `KDDIの有価証券報告書（第42期・2026年3月31日現在）では、提出会社の平均年間給与は${n(YUHO[0].salary)}円（${n(YUHO[0].emp)}名・平均年齢${YUHO[0].age}歳・平均勤続年数${YUHO[0].tenure}年）で、前期の${n(YUHO[1].salary)}円から3.2%増えています。キャリア採用の募集要項の理論年収は576万円〜929万円です。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "KDDI 新卒採用 募集要項（2028年度）", url: "https://career.kddi.com/freshers/information/" },
  { label: "KDDI 新卒採用 コース紹介", url: "https://career.kddi.com/freshers/recruit/" },
  { label: "KDDI 新卒採用 FAQ", url: "https://career.kddi.com/freshers/faq/" },
  { label: "KDDI キャリア採用 募集要項", url: "https://career.kddi.com/career/recruit/" },
  { label: "KDDI キャリア採用 FAQ", url: "https://career.kddi.com/career/faq/" },
  { label: "KDDI キャリア採用 職種一覧（採用応募システム）", url: "https://job.axol.jp/hy/c/kddi/job/list" },
  { label: "KDDI ESGデータ（社会）", url: "https://www.kddi.com/corporate/sustainability/esg-data-society/" },
  { label: "KDDI 有価証券報告書 第42期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YKG2.pdf" },
  { label: "KDDI 有価証券報告書 第41期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VXGZ.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "KDDIに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            KDDIに第二新卒で入れる？新卒採用は「既卒者も応募可。就業経験は問わない」・キャリア採用114件の必須経験年数【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "既卒可", l: "2028年度新卒採用（就業経験は問わない）" },
              { v: "300名予定", l: "新卒採用の募集人数" },
              { v: "71件", l: "キャリア採用114件のうち必須の経験年数あり" },
              { v: "52人", l: "30歳未満の中途採用（2025年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            KDDIの2028年度新卒採用は、応募資格に<strong>「※既卒者も応募可。就業経験は問わない」</strong>と明記しています。卒業後の年数の上限は書かれておらず、社会人経験のある第二新卒の方も新卒採用の枠で応募できます。
            キャリア採用は職種別の募集で、{CHECKED}時点の求人114件のうち71件が「2年以上」「3年以上」などの経験年数を必須としていました。社会人1〜2年目の方には、新卒採用のほうが応募資格の点で入りやすい入口です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            KDDIの新卒・キャリア採用ページ、採用応募システム、ESGデータ、有価証券報告書は、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>2028年度新卒採用の応募資格と初任給</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr className="border-b border-gray-100">
                <th className="p-3 text-left bg-navy text-white w-1/4">応募資格</th>
                <td className="p-3">2028年3月までに大学、大学院、高専を卒業（見込み）もしくは修了（見込み）の方。「※既卒者も応募可。就業経験は問わない」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <th className="p-3 text-left bg-navy text-white">雇用形態・募集人数</th>
                <td className="p-3">正社員（総合職）・300名予定</td>
              </tr>
              <tr className="border-b border-gray-100">
                <th className="p-3 text-left bg-navy text-white">コース</th>
                <td className="p-3">初期配属先を確約するコース（ネットワークインフラ、ソリューションエンジニア、アプリケーションエンジニア、セキュリティ、データサイエンス、法務＆知財、アカウンティング＆ファイナンス、アカウントコンサル、カスタマーサービスなど）とOPENコース（技術系・業務系）。併願は不可</td>
              </tr>
              <tr className="border-b border-gray-100">
                <th className="p-3 text-left bg-navy text-white">ベース初任給</th>
                <td className="p-3">博士 373,000円／修士 333,000円～／学士 313,000円～（入社コースと学位・専攻が合致しない場合や、ビジネスインキュベーション・アカウントコンサル・パートナーコンサル・カスタマーサービス・OPENコース業務系で入社する場合は対象外）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <th className="p-3 text-left bg-navy text-white">初任給の加算</th>
                <td className="p-3">学会の経験・論文投稿、特定領域の上位資格、長期インターンシップ優秀者、入社後の実業務で発揮できる卓越したスキルなどに応じて個別に加算（上限 〜343,000円・〜330,000円）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※KDDI 新卒採用 募集要項・コース紹介（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用のFAQでも、応募資格について「大学、大学院、高等専門学校を卒業（見込み）もしくは修了（見込み）の方であれば、既卒者の方もご応募可能です」と回答しています。第二新卒・社会人経験者に限った設問はありません。
          注意点として、FAQには本選考で一度不合格になった場合に再度本エントリーできるかという設問があり、再エントリーはできないと回答しています。新卒として在学中に不合格になった方は、既卒後に同じ新卒採用へ再応募できない可能性があります。
          コースによっては、ネットワークエンジニア・アプリケーションエンジニア・セキュリティ関連の業務経験を応募要件の例として挙げており、社会人としての経験が新卒採用でも評価の材料になります。
          新卒採用で既卒者の就業経験を問わない企業には<Link href="/knowledge/ajinomoto-dai2-shinsotsu/" className={link}>味の素</Link>もあり、反対に<Link href="/knowledge/mitsubishi-estate-dai2-shinsotsu/" className={link}>三菱地所</Link>は就業経験のある既卒者を対象外としています。
        </p>

        <h2>キャリア採用の公開求人114件の必須経験年数（{CHECKED}時点）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必須の経験年数（最も短い記載）</th>
                <th className="p-3 text-right rounded-tr-lg">求人数</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v}件</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 font-bold">
                <td className="p-3">経験年数の記載あり 計</td>
                <td className="p-3 text-right">71件</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※KDDI キャリア採用の採用応募システムに掲載されていた114件（キャリア登録・アルムナイ／リファラルの案内2件を除く）を当サイトで1件ずつ確認しました。1つの求人に複数の年数がある場合は最も短い年数で数えています。</p>
        <p className="mb-10">
          経験年数の記載がない求人も、職種ごとの実務経験や資格（弁護士など）を必須としているものが中心です。114件に「第二新卒」の記載はなく、「未経験」の語が応募条件として使われていたのは2件でした。購買担当の「※通信業界未経験可」は職歴3年以上を前提に通信業界の経験を問わないという意味で、実務未経験で応募できるのはグループ会社の財務会計・経営管理担当（公認会計士・税理士・中小企業診断士などの資格が条件）の1件です。
          キャリア採用の募集要項の給与は「基本給：320,000円～562,000円」「理論年収：576万円～929万円」で、キャリア採用のFAQでは「性別・国籍・職歴などに制限は設けておりません」「中途採用にも積極的に取り組んでいますので新卒採用者と比べハンデはありません」と回答しています。
        </p>

        <h2>新卒採用と中途採用の人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">新卒</th>
                <th className="p-3 text-right">中途採用</th>
                <th className="p-3 text-right">うち30歳未満</th>
                <th className="p-3 text-right rounded-tr-lg">中途の割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.fresh}人</td>
                  <td className="p-3 text-right">{x.mid}人</td>
                  <td className="p-3 text-right">{x.u30}人</td>
                  <td className="p-3 text-right">{pct(x.mid, x.fresh)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※KDDI ESGデータ（社会・単体）「採用」（{CHECKED}確認）。30歳未満は男女の合計です。中途の割合は中途採用÷（新卒＋中途採用）で当サイトが計算した値で、法定の「正規雇用労働者の中途採用比率」ではありません。KDDIの公式サイトと有価証券報告書に中途採用比率の公表値は見当たりませんでした。</p>
        <p className="mb-10">
          KDDIの中途採用は2023年度に385人まで増え、2025年度は217人でした。中途採用のうち30歳未満は年50人前後（2023年度は113人）で、20代の中途入社者も一定数います。ただし、公開求人の多くが2〜3年以上の経験を必須としているため、社会人1〜2年目で応募できる求人は限られます。
          同じESGデータでは、新卒入社者の3年後定着率（2025年度）は男性84.8%・女性90.6%です。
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
              {YUHO.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.emp)}名</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.salary)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※KDDI 有価証券報告書「提出会社の状況」。従業員数は就業人員で、臨時従業員（第42期4,169名・第41期4,163名）は外数、子会社などへの出向社員（第42期3,641名・第41期3,691名）は含みません。平均年間給与は賞与及び基準外賃金を含みます。</p>
        <p className="mb-10">
          KDDIへの中途採用全般は<Link href="/company/kddi/" className={link}>KDDIへの転職ガイド</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/kddi/" className={link}>KDDIへの転職ガイド</Link></li>
          <li><Link href="/knowledge/softbank-dai2-shinsotsu/" className={link}>ソフトバンクに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/docomo-dai2-shinsotsu/" className={link}>NTTドコモに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/ajinomoto-dai2-shinsotsu/" className={link}>味の素に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsubishi-estate-dai2-shinsotsu/" className={link}>三菱地所に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/shorai-sei-shigoto-ranking/" className={link}>将来性のある仕事ランキング</Link></li>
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
