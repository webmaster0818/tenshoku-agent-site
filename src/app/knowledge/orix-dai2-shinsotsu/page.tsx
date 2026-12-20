import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/orix-dai2-shinsotsu/" },
  title: "オリックスに第二新卒で入れる？新卒採用は卒業後3年以内で就業経験なしが条件・キャリア採用4件はすべて経験必須【公式で確認】",
  description:
    "オリックスに第二新卒で応募する方法を公式採用ページで確認しました。新卒採用は卒業後3年以内で就業経験のない人が対象です。キャリア採用の公開求人4件の必須経験、中途採用比率の推移、新卒・中途の採用人数を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "オリックスに第二新卒で入れる？新卒採用の条件とキャリア採用4件の必須経験",
    description: "新卒採用の応募条件、キャリア採用の公開求人4件の必須経験、中途採用比率と採用人数を掲載しています。",
  },
};

const CHECKED = "2026年12月21日";
const link = "text-teal font-bold hover:underline";

// 人材関連データ（オリックス単体）
const HIRE = [
  { y: "2022年3月末", total: 101, newM: 21, newF: 19, midM: 51, midF: 10, ratio: "60.3%" },
  { y: "2023年3月末", total: 147, newM: 30, newF: 14, midM: 84, midF: 19, ratio: "70.0%" },
  { y: "2024年3月末", total: 205, newM: 30, newF: 42, midM: 105, midF: 28, ratio: "64.8%" },
  { y: "2025年3月末", total: 207, newM: 49, newF: 40, midM: 87, midF: 31, ratio: "57.0%" },
  { y: "2026年3月末", total: 243, newM: 55, newF: 38, midM: 117, midF: 33, ratio: "61.7%" },
];

// HRMOS の公開求人（全4件）
const JOBS = [
  { t: "建築監理", req: "建築関連の3年以上の実務経験＋一級建築士などの資格", y: "3年以上" },
  { t: "不動産投資・開発", req: "不動産の取得・開発・ファンド業務などの経験14項目のうちいずれか（「2年以上」「3年以上」を含む）", y: "項目により2〜3年以上・指定なし" },
  { t: "法人営業", req: "「金融機関での法人営業経験を有する方」", y: "指定なし（経験は必須）" },
  { t: "経理", req: "連結決算、または単体決算と税務申告の実務経験＋TOEIC700点以上", y: "指定なし（経験は必須）" },
];

const faq = [
  {
    q: "オリックスに第二新卒の採用枠はありますか？",
    a: "当サイトが確認した新卒採用・キャリア採用の公式ページと公開求人4件には、「第二新卒」や「ポテンシャル採用」という採用枠の記載はありませんでした。新卒採用の募集要項では「卒業後3年以内で就業経験のない方は、新卒としてご応募いただけます」としています。",
  },
  {
    q: "社会人1〜2年目でもオリックスの新卒採用に応募できますか？",
    a: "募集要項とFAQの条件は「卒業後3年以内」かつ「就業経験のない方」です。正社員として働いた経験がある人の扱いは公式ページに書かれていないため、応募前に採用担当へ確認してください。卒業後3年以上の人は中途採用のページから応募するよう案内されています。",
  },
  {
    q: "キャリア採用に未経験で応募できる求人はありますか？",
    a: "2026年12月21日に確認したHRMOSの公開求人は全4件（建築監理・不動産投資・開発・法人営業・経理）で、いずれも実務経験を必須条件にしていました。未経験可と書かれた求人はありませんでした。",
  },
  {
    q: "中途入社と新卒入社で処遇に違いはありますか？",
    a: "キャリア採用FAQで「キャリア入社と新卒入社での処遇の違いはありません」と回答されています。在籍者の比率は「キャリア入社：新卒入社は4：6」（2026年3月末時点）とされています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "オリックス 新卒採用 募集要項（応募資格・初任給）", url: "https://www.orix.co.jp/recruit/recruiting/requirement/" },
  { label: "オリックス 新卒採用 よくあるご質問", url: "https://www.orix.co.jp/recruit/recruiting/faq/" },
  { label: "オリックス キャリア採用 よくあるご質問", url: "https://www.orix.co.jp/grp/recruit/recruit-career/faq/" },
  { label: "オリックス キャリア採用 選考プロセス", url: "https://www.orix.co.jp/grp/recruit/recruit-career/process/" },
  { label: "オリックス キャリア採用 人事担当役員メッセージ（キャリア採用比率）", url: "https://www.orix.co.jp/grp/recruit/recruit-career/message/" },
  { label: "オリックス キャリア採用 求人一覧（HRMOS）", url: "https://hrmos.co/pages/orix/jobs" },
  { label: "オリックス 人材関連データ（採用人数・中途採用社員比率・平均年間給与）", url: "https://www.orix.co.jp/grp/company/sustainability/social/employee/data.html" },
];

export default function Page() {
  const last = HIRE[HIRE.length - 1];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "オリックスに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            オリックスに第二新卒で入れる？新卒採用は卒業後3年以内で就業経験なしが条件・キャリア採用4件はすべて経験必須【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "卒業後3年以内", l: "新卒として応募できる条件（就業経験のない方）" },
              { v: "記載なし", l: "第二新卒・ポテンシャル採用の枠（公式ページと公開求人で確認）" },
              { v: "4件", l: "キャリア採用の公開求人（すべて実務経験が必須）" },
              { v: last.ratio, l: "中途採用社員比率（オリックス単体・2026年3月末）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            オリックスには、公式ページで確認できる範囲では<strong>「第二新卒採用」という枠はありません</strong>。
            新卒採用は<strong>卒業後3年以内で就業経験のない人</strong>まで応募でき、卒業後3年以上の人は中途採用から応募する案内です。
            キャリア採用の<strong>公開求人4件はいずれも実務経験が必須</strong>で、社会人経験の浅い人が応募できる求人は見当たりませんでした。
            一方で、採用人数に占める中途採用の比率は57〜70%で推移しており、中途採用そのものは多い会社です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            オリックスの採用ページ・HRMOSの求人一覧・人材関連データは、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>状況別の応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">卒業後3年以内・就業経験なし（既卒）</td>
                <td className="p-3 font-bold text-navy">新卒採用</td>
                <td className="p-3 text-text-secondary">「卒業後3年以内で就業経験のない方は、新卒としてご応募いただけます。」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">卒業後3年以内・正社員の就業経験あり</td>
                <td className="p-3 font-bold text-navy">公式に記載なし</td>
                <td className="p-3 text-text-secondary">新卒・中途のどちらで応募するかは書かれていません。採用担当への確認が必要です。</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">卒業後3年以上</td>
                <td className="p-3 font-bold text-navy">キャリア採用（中途）</td>
                <td className="p-3 text-text-secondary">「卒業後3年以上の方は 中途採用のページ からご応募ください。」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※オリックス 新卒採用 募集要項・よくあるご質問（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用には総合職（全国グローバル・首都圏エリア）とスタッフ職があり、募集要項には「※2027年4月入社のスタッフ職採用は実施いたしません。」と書かれています。
          初任給（基本給・2026年4月実績）は、総合職の全国グローバルが四大卒310,000円・修士了330,000円、首都圏エリアが四大卒295,000円・修士了315,000円、スタッフ職が四大卒245,000円です。
        </p>

        <h2>キャリア採用の公開求人4件の必須経験</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人</th>
                <th className="p-3 text-left">必須条件（要約）</th>
                <th className="p-3 text-left rounded-tr-lg">経験年数</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.t} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{x.t}</td>
                  <td className="p-3 text-text-secondary">{x.req}</td>
                  <td className="p-3">{x.y}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※オリックスのキャリア採用求人一覧（HRMOS・「全 4 件」・{CHECKED}確認）の各求人の応募資格を当サイトで要約。経理の求人には会計スペシャリストの区分もあり、公認会計士資格、または監査経験10年以上とTOEIC800点以上が条件です。
        </p>
        <p className="mb-10">
          4件とも、職種に直結する実務経験か資格を必須にしています。年数の指定がない法人営業・経理の求人も、金融機関での法人営業経験や決算・税務の実務経験が前提です。
          給与の記載がある求人では、基本給463,700〜525,300円、アソシエイトクラスの想定年収600万〜1,000万円と書かれています。
          選考は「応募→書類選考→面接（複数回）・適性検査→内定→ご入社」の流れで、キャリア採用FAQでは「入社に当たって必ずしも金融業界での就業経験が必要ということはありません」「学歴に制限はございません」と回答しています。
        </p>

        <h2>採用人数と中途採用社員比率の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">採用人数合計</th>
                <th className="p-3 text-right">新卒（男性・女性）</th>
                <th className="p-3 text-right">中途（男性・女性）</th>
                <th className="p-3 text-right rounded-tr-lg">中途採用社員比率</th>
              </tr>
            </thead>
            <tbody>
              {HIRE.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.y}</td>
                  <td className="p-3 text-right">{x.total}名</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.newM + x.newF}名（{x.newM}・{x.newF}）</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.midM + x.midF}名（{x.midM}・{x.midF}）</td>
                  <td className="p-3 text-right">{x.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※オリックス 人材関連データ「採用人数」「中途採用社員比率」（オリックス単体・{CHECKED}確認）。人事担当役員メッセージ（公表日2026年9月30日）では、正規雇用労働者のキャリア採用比率を2023年度64.9%・2024年度57.0%・2025年度61.7%としており、2023年度の値は人材関連データ（64.8%）と0.1ポイント異なります。
        </p>
        <p className="mb-10">
          オリックス単体の採用人数は2022年3月末の101名から2026年3月末の243名へ増え、そのうち中途採用は{last.midM + last.midF}名でした。
          中途採用が多い一方で、公開求人は即戦力の職種に限られています。社会人経験が浅い人は、新卒採用の条件（卒業後3年以内・就業経験なし）に当てはまるかをまず確認する必要があります。
          平均年間給与（オリックス単体）は2026年3月末で10,396,546円です。年収の詳細は<Link href="/company/orix/" className={link}>オリックスへの転職ガイド</Link>にまとめています。
        </p>

        <h2>第二新卒でオリックスを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "新卒採用の条件に当てはまるかを確かめる", d: "卒業後3年以内で就業経験がなければ、新卒として応募できます。正社員の就業経験がある場合の扱いは公式に書かれていないため、応募前に採用担当に確認してください。" },
            { t: "経験を積んでからキャリア採用に応募する", d: "公開求人4件は、建築・不動産・金融機関での法人営業・経理の実務経験が前提です。志望する部門に近い経験を積み、求人の必須条件を満たしてから応募するのが現実的です。" },
            { t: "求人の更新を確認する", d: "キャリア採用の求人はHRMOSの一覧に掲載されます。件数は時期によって変わるため、定期的に一覧を確認してください。" },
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
          <li><Link href="/company/orix/" className={link}>オリックスへの転職ガイド</Link></li>
          <li><Link href="/company/kinyu-salary/" className={link}>金融業界の年収ランキング</Link></li>
          <li><Link href="/knowledge/nissay-dai2-shinsotsu/" className={link}>日本生命に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link></li>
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
