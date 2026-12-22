import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/mitsubishi-corp-dai2-shinsotsu/" },
  title: "三菱商事に第二新卒で入れる？総合職の第二新卒採用は就業3年以内が対象【公式採用ページで確認】",
  description:
    "三菱商事の第二新卒採用（総合職）の応募資格と選考日程を、公式キャリア採用サイトとESGデータで確認しました。新卒入社後の就業年数3年以内が対象で、2026年は6月19日〜7月10日にエントリーを受け付けました（現在は募集終了）。総合職キャリア採用者数の推移と平均年間給与も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "三菱商事に第二新卒で入れる？総合職の第二新卒採用を公式で確認",
    description: "就業年数3年以内が対象の第二新卒採用の応募資格・選考日程と、キャリア採用者数の推移を掲載しています。",
  },
};

const CHECKED = "2026年12月20日";
const link = "text-teal font-bold hover:underline";

// 三菱商事 ESGデータ（ja_esg_index_2026.xlsx「社会」シート・採用実績（単体））
const HIRES = [
  { y: "2021年度", newGrad: 123, career: 16 },
  { y: "2022年度", newGrad: 120, career: 43 },
  { y: "2023年度", newGrad: 127, career: 79 },
  { y: "2024年度", newGrad: 139, career: 77 },
  { y: "2025年度", newGrad: 139, career: 44 },
];
const QUIT_2025 = 0.75; // 自己都合退職者の比率（単体・2025年度・％）

// 2026年3月期 有価証券報告書（提出会社）
const SALARY = 21125472;

// 第二新卒採用（総合職）2026年の選考日程（キャリア採用サイト 選考プロセス）
const STEPS = [
  { s: "エントリー（WEB試験含む）", d: "6月19日（金）〜7月10日（金）13時", n: "エントリーシートと職務経歴書を提出し、計数・言語・英語・適性アセスメントのWEB試験を受験" },
  { s: "一次面接（オンライン）", d: "7月23日（木）・24日（金）", n: "書類選考の結果は7月中旬を目途に連絡" },
  { s: "二次面接（対面）", d: "7月31日（金）・8月1日（土）", n: "海外在住など来社が難しい場合はオンラインも可" },
  { s: "三次面接（対面）", d: "8月21日（金）・22日（土）", n: "両日とも予定を空けるよう案内" },
  { s: "合格通知", d: "9月下旬〜", n: "三次面接の合格後に処遇条件の面談" },
  { s: "入社", d: "12月以降（想定）", n: "入社時期は個別に決定" },
];

const ratio = (x: { newGrad: number; career: number }) => ((x.career / (x.newGrad + x.career)) * 100).toFixed(1);

const faq = [
  {
    q: "三菱商事に第二新卒の採用枠はありますか？",
    a: "あります。公式キャリア採用サイトには「総合職（第二新卒採用）」の選考があり、「選考実施年の3月末時点で、勤続年数が3年以内の方を対象」としています。特定のスキルや専門性がなくても応募でき、配属先は選考を通じて広く検討するとされています。2026年の選考はエントリー期間（6月19日〜7月10日）が終わり、" + CHECKED + "時点では「募集終了」と表示されています。",
  },
  {
    q: "第二新卒採用の応募資格は何ですか？",
    a: "キャリア採用の募集要項では、①大学または大学院の学士号・修士号・博士号のいずれかを取得済み、②就業経験（実務経験）がある、③第二新卒選考は新卒入社後、2026年3月末時点で就業年数が3年以内、の3点が挙げられています。複数選考への応募も可能です。",
  },
  {
    q: "就業経験がない既卒でも三菱商事に応募できますか？",
    a: "新卒採用の募集要項では、応募資格を「大学または大学院の学士号・修士号・博士号のいずれかを2028年7月末までに取得予定（既卒も可）、かつ、就労経験がない方」としています。就労経験がない既卒者は新卒採用、就業経験がある人は第二新卒採用またはキャリア採用の対象です。",
  },
  {
    q: "第二新卒で入社した場合の給与はいくらですか？",
    a: "キャリア採用の募集要項では、総合職の月給を「350,000円〜」とし、経験・スキルを考慮のうえ当社規定により決定するとしています。新卒採用の総合職初任給は学士卒350,000円・修士卒385,000円（2026年度実績）です。2026年3月期の有価証券報告書では、提出会社の平均年間給与は21,125,472円です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "三菱商事 キャリア採用 選考プロセス（総合職・総合職（第二新卒採用））", url: "https://www.career-mc.com/career/recruit/process.html" },
  { label: "三菱商事 キャリア採用 募集要項", url: "https://www.career-mc.com/career/recruit/requirement.html" },
  { label: "三菱商事 キャリア採用 よくあるご質問", url: "https://www.career-mc.com/career/recruit/faq.html" },
  { label: "三菱商事 新卒採用 募集要項", url: "https://www.career-mc.com/newgraduate/recruit/requirement.html" },
  { label: "三菱商事 新卒採用 FAQ", url: "https://www.career-mc.com/newgraduate/recruit/faq.html" },
  { label: "三菱商事 ESGデータ（Excel・採用実績／自己都合退職者の比率）", url: "https://www.mitsubishicorp.com/jp/ja/sustainability/esg-data/files/ja_esg_index_2026.xlsx" },
  { label: "EDINET 三菱商事 2026年3月期 有価証券報告書（S100YB25）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YB25.pdf" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "三菱商事に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            三菱商事に第二新卒で入れる？総合職の第二新卒採用は就業3年以内が対象【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3年以内", l: "第二新卒採用の対象（新卒入社後の就業年数・選考年の3月末時点）" },
              { v: "6月〜7月", l: "2026年のエントリー期間（6/19〜7/10・現在は募集終了）" },
              { v: `${HIRES[4].career}人`, l: "総合職キャリア採用者数（2025年度・単体）" },
              { v: `${Math.floor(SALARY / 10000).toLocaleString("ja-JP")}万円`, l: "平均年間給与（2026年3月期 有価証券報告書）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            三菱商事には<strong>「総合職（第二新卒採用）」という選考があり、新卒入社後の就業年数が3年以内の人が対象</strong>です。
            公式サイトでは「特定のスキルや専門性を有していない場合でも」応募してほしいとしており、部署ごとに専門性を求める通常のキャリア採用とは別の枠です。
            2026年の選考は6月19日〜7月10日にエントリーを受け付け、{CHECKED}時点では「募集終了」と表示されています。次回の日程は公表されていないため、キャリア登録やマイページで告知を待つ形になります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            三菱商事のキャリア採用サイト・新卒採用サイト・ESGデータ・有価証券報告書は、いずれも{CHECKED}に確認しました。選考日程と応募資格は年度ごとに変わります。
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
                <td className="p-3">大学・大学院を卒業し、就労経験がない（既卒）</td>
                <td className="p-3 font-bold text-navy">新卒採用</td>
                <td className="p-3 text-text-secondary">2028年7月末までに学位を取得予定「（既卒も可）、かつ、就労経験がない方」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">新卒で就職し、就業年数が3年以内</td>
                <td className="p-3 font-bold text-navy">総合職（第二新卒採用）</td>
                <td className="p-3 text-text-secondary">「新卒入社後、2026年3月末時点で就業年数が3年以内であること」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">就業経験があり、特定分野の専門性がある</td>
                <td className="p-3 font-bold text-navy">総合職（キャリア採用・春選考／秋選考）</td>
                <td className="p-3 text-text-secondary">「ポジション毎に部局の求める専門性・スキルを備え」た人を募集</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※三菱商事 新卒採用 募集要項、キャリア採用 募集要項・選考プロセス（{CHECKED}確認）。キャリア採用の募集要項には「複数選考への応募可」と記載されています。
        </p>
        <p className="mb-10">
          第二新卒採用と通常のキャリア採用は、どちらも学位の取得と就業経験が条件ですが、求める内容が異なります。
          キャリア採用は「即戦力として貢献いただく」ことを前提に部局ごとの案件へ応募する形式で、第二新卒採用は選考を通じてキャリア志向を聞きながら配属先を広く検討する形式です。
          新卒入社後3年以内で、今の仕事の専門性が三菱商事の募集案件と直接結びつかない人は、第二新卒採用が主な入口になります。
        </p>

        <h2>2026年の第二新卒採用の選考日程</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">段階</th>
                <th className="p-3 text-left">日程（2026年）</th>
                <th className="p-3 text-left rounded-tr-lg">内容</th>
              </tr>
            </thead>
            <tbody>
              {STEPS.map((x) => (
                <tr key={x.s} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap font-bold text-navy">{x.s}</td>
                  <td className="p-3 whitespace-nowrap">{x.d}</td>
                  <td className="p-3 text-text-secondary">{x.n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※三菱商事 キャリア採用 選考プロセス「総合職（第二新卒採用）」（{CHECKED}確認・表示は「募集終了」）。年は曜日の表記から2026年と判断しています。
        </p>
        <p className="mb-10">
          エントリーから合格通知まで約3か月で、面接は3回です。一次面接はオンライン、二次・三次面接は本店（東京）での対面が原則とされています。
          同じページに載っている総合職の春選考（エントリー3月4日〜26日）・秋選考（10月9日〜11月5日）は、応募する案件を選ぶ形式で、第二新卒採用とは時期も別です。
          社会人1〜3年目の人が次の機会を逃さないためには、キャリア登録をして春から夏にかけての告知を確認しておく必要があります。
        </p>

        <h2>総合職の新卒採用とキャリア採用の人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={th}>新卒採用</th>
                <th className={th}>キャリア採用</th>
                <th className="p-3 text-right rounded-tr-lg">キャリア採用の割合</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.newGrad}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.career}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{ratio(x)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※三菱商事 ESGデータ（Excel）「社会」シートの「採用実績（単体）」の総合職・新卒採用者数と総合職・キャリア採用者数（{CHECKED}確認）。キャリア採用の人数は第二新卒採用を区別せずに集計されています。割合は当サイトで計算しました。
        </p>
        <p className="mb-10">
          総合職のキャリア採用者数は2021年度の{HIRES[0].career}人から2023年度に{HIRES[2].career}人まで増え、2025年度は{HIRES[4].career}人（総合職採用全体の{ratio(HIRES[4])}%）でした。
          第二新卒採用の人数は公表されていないため、この中にどれだけ含まれるかは分かりません。
          同じESGデータでは、2025年度の自己都合退職者の比率（単体）は{QUIT_2025}%です。
        </p>

        <h2>給与と待遇</h2>
        <p className="mb-4">
          キャリア採用の募集要項では、総合職の月給は「350,000円〜」で、経験・スキルを考慮して決定するとされています。
          賞与は年2回（6月・12月）、試用期間は入社後6か月、勤務時間は9時15分〜17時30分（標準7時間15分）で、2025年度の月間平均残業時間は11.4時間と記載されています。
          新卒採用の総合職初任給は学士卒350,000円・修士卒385,000円（2026年度実績）です。
        </p>
        <p className="mb-10">
          2026年3月期の有価証券報告書では、提出会社の平均年間給与は{SALARY.toLocaleString("ja-JP")}円です。全従業員の平均で、年代や職位による差は含まれていません。
          年収の推移や中途採用全体の情報は<Link href="/company/mitsubishi-corp/" className={link}>三菱商事への転職</Link>、他の総合商社との比較は<Link href="/company/shosha-salary/" className={link}>総合商社の年収</Link>にまとめています。
        </p>

        <h2>第二新卒で三菱商事を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "就業年数の基準日を確認する", d: "対象は「選考実施年の3月末時点で」新卒入社後の就業年数が3年以内の人です。2026年の選考では2026年3月末が基準でした。選考は夏に行われるため、入社3年目の人は次の年度の基準日を過ぎると対象から外れる可能性があります。" },
            { t: "キャリア登録をして告知を待つ", d: "第二新卒採用は通年募集ではなく、期間を区切った選考です。2026年はエントリー期間が約3週間でした。公式ページのキャリア登録やマイページで、次回の日程が出たらすぐに準備できるようにしておきます。" },
            { t: "エントリーシートと職務経歴書を準備する", d: "エントリー時に職務経歴書の提出が必要です。専門性は問われない枠ですが、これまでの仕事で何をしてきたかと、三菱商事で何に挑戦したいかを説明できるように整理しておくと、面接でも一貫した話ができます。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          他の総合商社の採用区分は<Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅に第二新卒で入れるか</Link>、若手向けの転職エージェントは<Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link>にまとめています。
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
          <li><Link href="/knowledge/itochu-dai2-shinsotsu/" className="text-teal font-bold hover:underline">伊藤忠商事に第二新卒で入れるか</Link></li>
          <li><Link href="/company/mitsubishi-corp/" className={link}>三菱商事への転職は難しい？中途採用・平均年収</Link></li>
          <li><Link href="/company/shosha-salary/" className={link}>総合商社の年収比較</Link></li>
          <li><Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/agc-dai2-shinsotsu/" className={link}>AGCに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/tobu-dai2-shinsotsu/" className={link}>東武鉄道に第二新卒で入れるか</Link></li>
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
