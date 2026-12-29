import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/sogo-shosha-tenshoku-muzukashii/" },
  title: "総合商社への転職は難しい？6社のキャリア採用は2025年度に合計240人、2年で34%減【各社の公表値】",
  description:
    "総合商社への転職の難しさを、三菱商事・三井物産・伊藤忠商事・住友商事・丸紅・双日の公表値で確認しました。キャリア採用は6社合計で2025年度240人と、2年で34.2%減っています。応募条件も整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "総合商社への転職は難しい？6社のキャリア採用人数で確認",
    description: "総合商社6社のキャリア採用人数の推移と応募条件を、各社の公表資料で比較しています。",
  },
};

const CHECKED = "2026年12月30日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "総合商社への中途採用は何人くらいですか？",
    a: "三菱商事（総合職）・三井物産・伊藤忠商事・住友商事・丸紅・双日の6社の合計で、2025年度は240人です。2023年度の365人、2024年度の348人から減っています（各社の公表値を当サイトで合計）。",
  },
  {
    q: "総合商社の転職倍率はどのくらいですか？",
    a: "当サイトが2026年12月30日に確認した各社の資料には、キャリア採用の応募者数の記載がなく、倍率は計算できません。採用人数と、募集ポジションごとの応募条件で難しさを判断することになります。",
  },
  {
    q: "英語力や海外経験がないと応募できませんか？",
    a: "住友商事は、海外駐在や留学などの海外経験は必須ではないと回答しています。ただし、職種やポジションによっては実用英語のスキルや海外企業との交渉経験を求める場合があり、募集ポジションごとの条件の確認が必要です。",
  },
  {
    q: "一度不合格になっても再応募できますか？",
    a: "会社によって異なります。住友商事は過去に不合格になった人も再チャレンジできるとしています。三井物産は、2025年度と2026年度の採用選考で書類選考以降に不合格になった人を応募の対象外としています。",
  },
  {
    q: "キャリア採用の割合が高い総合商社はどこですか？",
    a: "2025年度は住友商事が34.2%で最も高く、三井物産32.1%、三菱商事（総合職）24.0%、丸紅23.5%、伊藤忠商事14.5%、双日11.0%の順です。集計範囲は会社ごとに異なるため、目安としてご覧ください。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "三菱商事 ESGデータ（採用実績・単体）", url: "https://www.mitsubishicorp.com/jp/ja/sustainability/esg-data/files/ja_esg_index_2026.xlsx" },
  { label: "三菱商事 キャリア採用 選考プロセス", url: "https://www.career-mc.com/career/recruit/process.html" },
  { label: "三井物産 人材マネジメント関連データ", url: "https://www.mitsui.com/jp/ja/company/outline/human_resource_management/performance_data/index.html" },
  { label: "三井物産 キャリア採用情報", url: "https://career.mitsui.com/recruit/career/" },
  { label: "三井物産 募集ポジション（キャリア採用）", url: "https://career.mitsui.com/recruit/career/jobs/" },
  { label: "伊藤忠商事 サステナビリティ 社会（男女別採用人数とキャリア採用比率）", url: "https://www.itochu.co.jp/ja/csr/pdf/26fullj141-218.pdf" },
  { label: "住友商事 サステナビリティ 人的資本", url: "https://sumitomocorp.disclosure.site/ja/themes/31" },
  { label: "住友商事 Enriching+ キャリア採用の気になるポイント", url: "https://www.sumitomocorp.com/ja/jp/enrich/contents/0052" },
  { label: "丸紅 サステナビリティ 社会データ", url: "https://marubeni.disclosure.site/ja/themes/28/" },
  { label: "丸紅 キャリア採用情報", url: "https://www.marubeni-recruit.com/mid-career/entry" },
  { label: "双日 Sojitz ESG BOOK 社会性データ", url: "https://www.sojitz.com/jp/sustainability/sojitz_esg/s/data/" },
  { label: "豊田通商 第105期 有価証券報告書", url: "https://www.toyota-tsusho.com/ir/library/securities-report/upload_files/105th_yuho_ALL.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "総合商社への転職の難しさ" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            総合商社への転職は難しい？6社のキャリア採用人数と応募条件を公表値で確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "240人", l: "6社のキャリア採用の合計（2025年度）" },
              { v: "−34.2%", l: "2023年度（365人）からの増減" },
              { v: "23.3%", l: "採用全体に占めるキャリア採用の割合（2025年度）" },
              { v: "67人", l: "6社で最も多い三井物産の人数（2025年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            総合商社への転職は、採用人数の少なさから見て<strong>難しい部類に入ります</strong>。三菱商事・三井物産・伊藤忠商事・住友商事・丸紅・双日のキャリア採用は、2025年度の合計で<strong>240人</strong>でした。2023年度の365人から2年続けて減っています。一方で、採用全体の約4分の1はキャリア採用で、募集部署が求める専門性と経験が合えば応募できます。
          </p>
          <p className="text-xs text-text-muted mt-3">採用人数と応募条件は、いずれも{CHECKED}に各社の公式サイトで確認しました。合計と割合は当サイトの計算です。口コミや内定者の体験談は掲載していません。</p>
        </div>

        <h2>総合商社6社のキャリア採用人数の推移</h2>
        <p className="mb-4">
          各社がサステナビリティサイトや人事データで公表している単体の採用人数を、2023〜2025年度（2024年3月期〜2026年3月期）でそろえました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[640px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-right">2023年度</th>
                <th className="p-3 text-right">2024年度</th>
                <th className="p-3 text-right">2025年度</th>
                <th className="p-3 text-right">2025年度の新卒採用</th>
                <th className="p-3 text-right rounded-tr-lg">2025年度のキャリア採用の割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/company/mitsui-bussan/" className={link}>三井物産</Link></td><td className="p-3 text-right whitespace-nowrap">85人</td><td className="p-3 text-right whitespace-nowrap">91人</td><td className="p-3 text-right whitespace-nowrap">67人</td><td className="p-3 text-right whitespace-nowrap">142人</td><td className="p-3 text-right whitespace-nowrap">32.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/company/sumitomo-corp/" className={link}>住友商事</Link></td><td className="p-3 text-right whitespace-nowrap">88人</td><td className="p-3 text-right whitespace-nowrap">64人</td><td className="p-3 text-right whitespace-nowrap">52人</td><td className="p-3 text-right whitespace-nowrap">100人</td><td className="p-3 text-right whitespace-nowrap">34.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/company/mitsubishi-corp/" className={link}>三菱商事</Link>（総合職）</td><td className="p-3 text-right whitespace-nowrap">79人</td><td className="p-3 text-right whitespace-nowrap">77人</td><td className="p-3 text-right whitespace-nowrap">44人</td><td className="p-3 text-right whitespace-nowrap">139人</td><td className="p-3 text-right whitespace-nowrap">24.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/company/marubeni/" className={link}>丸紅</Link></td><td className="p-3 text-right whitespace-nowrap">43人</td><td className="p-3 text-right whitespace-nowrap">47人</td><td className="p-3 text-right whitespace-nowrap">32人</td><td className="p-3 text-right whitespace-nowrap">104人</td><td className="p-3 text-right whitespace-nowrap">23.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/company/itochu/" className={link}>伊藤忠商事</Link></td><td className="p-3 text-right whitespace-nowrap">24人</td><td className="p-3 text-right whitespace-nowrap">27人</td><td className="p-3 text-right whitespace-nowrap">26人</td><td className="p-3 text-right whitespace-nowrap">153人</td><td className="p-3 text-right whitespace-nowrap">14.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/company/sojitz/" className={link}>双日</Link></td><td className="p-3 text-right whitespace-nowrap">46人</td><td className="p-3 text-right whitespace-nowrap">42人</td><td className="p-3 text-right whitespace-nowrap">19人</td><td className="p-3 text-right whitespace-nowrap">153人</td><td className="p-3 text-right whitespace-nowrap">11.0%</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">6社合計</td><td className="p-3 text-right whitespace-nowrap">365人</td><td className="p-3 text-right whitespace-nowrap">348人</td><td className="p-3 text-right whitespace-nowrap">240人</td><td className="p-3 text-right whitespace-nowrap">791人</td><td className="p-3 text-right whitespace-nowrap">23.3%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※各社の公表資料（{CHECKED}確認・出典はページ下部）。割合は、キャリア採用÷（新卒＋キャリア採用）で当サイトが計算しました。三菱商事は総合職のみ、住友商事は医療従事職を含む人数で、集計範囲は会社ごとに異なります。豊田通商は、2026年3月期の有価証券報告書に同じ形の人数の記載がないため含めていません。</p>
        <p className="mb-4">
          6社の合計は、2023年度の365人から2025年度は240人へ<strong>34.2%減りました</strong>。同じ期間に新卒採用は706人から791人へ増えています。2025年度のキャリア採用が前年度を上回った会社は6社の中になく、伊藤忠商事だけがほぼ横ばいです。
        </p>
        <p className="mb-10">
          人数が最も多い三井物産でも67人のため、1つの募集ポジションで採用される人数は少ないと考えられます。応募者数は、当サイトが確認した各社の資料に記載がなく、倍率は計算できません。
        </p>
        <h2>応募の条件：「就業経験」は共通、経験の中身はポジションごとに違う</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[440px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left rounded-tr-lg">応募の条件・募集の形（公式の記載）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 whitespace-nowrap">三菱商事</td><td className="p-3">キャリア採用（総合職）は、ポジションごとに求める専門性・スキルを備えた人が対象。別枠の第二新卒採用は、四年制大学または大学院の卒業、就業経験があること、就業年数3年以内が条件。今年度の第二新卒採用は募集を終了</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 whitespace-nowrap">三井物産</td><td className="p-3">大学または大学院の卒業、就労経験があることに加え、2026年度の選考でWebテスト不通過になっていないこと、2025・2026年度の選考で書類選考以降に不合格になっていないこと。2026年度第3クールの募集は2027年1月6日まで</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 whitespace-nowrap">丸紅</td><td className="p-3">通年・ポジション別の募集で、応募条件は募集部署ごとに異なる。書類選考、適性検査、複数回の面接の順に進む</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 whitespace-nowrap">住友商事</td><td className="p-3">海外経験は必須ではない。職種により実用英語や海外企業との交渉経験などを求める場合がある。過去に不合格になった人の再応募も可能</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※三菱商事・三井物産・丸紅のキャリア採用ページ、住友商事のオウンドメディア「Enriching+」のキャリア採用のQ&A（{CHECKED}確認）。三菱商事の第二新卒採用のページは、就業年数の基準日の表記が更新されていない箇所があるため、応募時に最新の募集要項をご確認ください。</p>
        <p className="mb-10">
          学歴と就業経験の条件は広く見えますが、選考の中心は募集部署が求める専門性です。住友商事は、面接で見る点として、経営理念と行動指針への共感、採用部署の事業に必要な経験・スキルや専門性、入社後のキャリアイメージの3つを挙げています。
        </p>
        <h2>難しい中でも確認できる、入社後の比率</h2>
        <ul className="mb-10">
          <li><strong>丸紅</strong>：本社の課長職に占めるキャリア採用者の割合は約2割です（採用サイト）。社員3,918人のうちキャリア入社は639人（16.3%）です（2026年3月期）。</li>
          <li><strong>住友商事</strong>：2026年4月時点で、全管理職に占めるキャリア採用者の割合は15%（約430人）です。</li>
        </ul>

        <p className="mb-10">
          中途で入社した人が管理職になっている割合は、入社後の評価を考える手がかりになります。各社の平均年収は、有価証券報告書の値で比べた<Link href="/company/shosha-salary/" className={link}>総合商社の年収ランキング</Link>をご覧ください。
        </p>
        <h2>総合商社への転職を目指すときの進め方</h2>
        <ul className="mb-10">
          <li><strong>募集時期を先に押さえる</strong>：三井物産は年3回のクール制、三菱商事は受付期間を区切った選考、丸紅は通年です。書類の準備を募集開始に合わせます。</li>
          <li><strong>不合格後の応募制限を確認する</strong>：三井物産は、直近2年度の選考で書類選考以降に不合格になった人を応募の対象外としています。準備が足りない状態で応募しないことも選択肢です。</li>
          <li><strong>社会人3年目までは第二新卒の区分も見る</strong>：条件は<Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事</Link>・<Link href="/knowledge/mitsui-bussan-dai2-shinsotsu/" className={link}>三井物産</Link>・<Link href="/knowledge/sumitomo-corp-dai2-shinsotsu/" className={link}>住友商事</Link>・<Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅</Link>・<Link href="/knowledge/itochu-dai2-shinsotsu/" className={link}>伊藤忠商事</Link>の各ページで確認できます。</li>
          <li><strong>グループ会社や専門商社も並行して見る</strong>：本体の採用は6社で年240人です。担当したい商品や地域が決まっている場合は、事業会社や専門商社の求人も候補になります。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((x) => (
            <details key={x.q} className="faq-item">
              <summary>{x.q}</summary>
              <div className="faq-answer">{x.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/company/shosha-salary/" className={link}>総合商社の年収ランキング</Link></li>
          <li><Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsui-bussan-dai2-shinsotsu/" className={link}>三井物産に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に入れるか</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url + s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
