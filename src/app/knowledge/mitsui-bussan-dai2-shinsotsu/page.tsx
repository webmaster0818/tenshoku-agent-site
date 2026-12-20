import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/mitsui-bussan-dai2-shinsotsu/" },
  title: "三井物産に第二新卒で入れる？新卒採用は就労経験があっても応募可・キャリア採用35件の応募条件を集計【公式で確認】",
  description:
    "三井物産に第二新卒で応募する方法を公式採用サイトで確認しました。新卒採用は既卒・就労経験者も応募でき、年齢制限はありません。キャリア採用の募集ポジション35件の必須条件と、キャリア採用数・比率の推移を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "三井物産に第二新卒で入れる？新卒採用とキャリア採用35件の条件を公式で確認",
    description: "新卒採用の応募資格、キャリア採用35件の必須条件の集計、キャリア採用数と比率の推移を掲載しています。",
  },
};

const CHECKED = "2026年12月21日";
const link = "text-teal font-bold hover:underline";

// 人材マネジメント関連データ（単体）「採用人数」
const HIRE = [
  { y: "22/3期", newG: 128, car: 63, ratio: "33.0%" },
  { y: "23/3期", newG: 111, car: 92, ratio: "45.3%" },
  { y: "24/3期", newG: 124, car: 85, ratio: "40.7%" },
  { y: "25/3期", newG: 129, car: 91, ratio: "41.4%" },
  { y: "26/3期", newG: 142, car: 67, ratio: "32.1%" },
];

// 募集ポジション35件（2026年度第3クール）の採用要件を当サイトで分類
const JOB_TOTAL = 35;
const JOB_STATS = [
  { k: "MUST に経験年数を明記", n: 2, note: "保険業界などで5年以上（1件）、計3年以上の経験（1件）" },
  { k: "「現在の業界は不問です」または「特になし」と記載", n: 9, note: "業界を問わない記載。職務上の経験を求める項目は別にある求人もあります" },
  { k: "採用要件欄の記載なし", n: 3, note: "求人ページに採用要件の欄がない" },
];

const faq = [
  {
    q: "三井物産に第二新卒の採用枠はありますか？",
    a: "当サイトが確認した採用サイトと募集ポジション35件には、「第二新卒」「ポテンシャル採用」という名称の採用枠はありませんでした。その代わり、28卒の選考情報FAQで「既卒や就労経験のある方でも新卒採用には応募できます」と回答しており、社会人経験の浅い人も新卒採用に応募できます。",
  },
  {
    q: "社会人2〜3年目でも新卒採用に応募できますか？",
    a: "応募できます。新卒採用の応募資格は「2028年9月末までに取得見込みの方（既卒も可）」で、FAQでは「新卒採用の応募に際し、年齢制限は設けていません」とも回答しています。ただし三井物産はインターンシップを本選考に組み込んでおり、「インターンシップに参加せずに入社することはできません」とされています。",
  },
  {
    q: "キャリア採用に応募する条件は何ですか？",
    a: "総合職のキャリア採用の応募資格は、大学・大学院を卒業していること、就労経験（実務経験）があること、2026年度採用選考でWebテスト不通過になっていないこと、2025・2026年度の採用選考で書類選考以降に不合格になっていないことの4つです。社会人経験の年数の下限は書かれていません。",
  },
  {
    q: "新卒採用とキャリア採用を両方受けられますか？",
    a: "28卒選考情報のFAQで「就労経験のある方はキャリア採用にも応募できますので、あわせてご検討ください」と案内されています。ただしキャリア採用の応募資格には、過去の採用選考で書類選考以降に不合格となっていないことが含まれるため、応募の順番と時期には注意が必要です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "三井物産 新卒採用 募集要項（応募資格・採用実績・初任給）", url: "https://career.mitsui.com/recruit/recruit/" },
  { label: "三井物産 28卒 選考情報（FAQ：既卒・就労経験者の応募、年齢制限、インターンシップ）", url: "https://career.mitsui.com/recruit/internship/" },
  { label: "三井物産 キャリア採用 募集要項（応募資格・処遇・残業時間）", url: "https://career.mitsui.com/recruit/career/" },
  { label: "三井物産 募集ポジション（キャリア採用）", url: "https://career.mitsui.com/career-jobs/" },
  { label: "三井物産 人材マネジメント関連データ（採用人数・キャリア採用比率）", url: "https://www.mitsui.com/jp/ja/company/outline/human_resource_management/performance_data/index.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "三井物産に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            三井物産に第二新卒で入れる？新卒採用は就労経験があっても応募可・キャリア採用35件の応募条件を集計【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "応募できる", l: "就労経験のある人の新卒採用への応募（年齢制限なし）" },
              { v: "記載なし", l: "第二新卒・ポテンシャル採用という名称の枠" },
              { v: `${JOB_TOTAL}件`, l: "キャリア採用の募集ポジション（2026年度第3クール）" },
              { v: "67名", l: "キャリア採用数（26/3期・単体）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            三井物産には「第二新卒採用」という名称の枠はありませんが、<strong>新卒採用は既卒・就労経験のある人も応募でき、年齢制限もありません</strong>。
            ただし新卒採用は<strong>インターンシップへの参加が入社の前提</strong>です。
            就労経験があれば<strong>キャリア採用にも応募でき</strong>、2026年度第3クールの募集ポジションは35件で、MUST に経験年数を明記している求人は2件でした。
          </p>
          <p className="text-xs text-text-muted mt-3">
            三井物産の採用ポータルサイト（新卒・キャリア）と人材マネジメント関連データは、いずれも{CHECKED}に確認しました。募集内容はクールごとに変わります。
          </p>
        </div>

        <h2>第二新卒が応募できる2つの区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">新卒採用（28卒）</th>
                <th className="p-3 text-left rounded-tr-lg">キャリア採用（総合職）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">応募資格</td>
                <td className="p-3 text-text-secondary">学士・修士・博士を「2028年9月末までに取得見込みの方（既卒も可）」。年齢制限なし</td>
                <td className="p-3 text-text-secondary">大学・大学院を卒業し「就労経験（実務経験）のあること」など4条件</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">就労経験のある人</td>
                <td className="p-3 text-text-secondary">「既卒や就労経験のある方でも新卒採用には応募できます」</td>
                <td className="p-3 text-text-secondary">応募の前提（経験年数の下限は記載なし）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">選考の特徴</td>
                <td className="p-3 text-text-secondary">インターンシップが本選考に組み込まれている。28卒第1クールの応募締切は2027年1月5日</td>
                <td className="p-3 text-text-secondary">年3回のクール制。第3クールのエントリー締切は2027年1月6日・入社は2027年7月1日</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">初任給（27年4月予定）</td>
                <td className="p-3 text-text-secondary" colSpan={2}>Global：学卒350,000円・院卒385,000円／Regional：学卒340,000円・院卒375,000円。キャリア採用者は「経験・能力を考慮のうえ、当社規定により決定」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※三井物産 新卒採用 募集要項・28卒 選考情報・キャリア採用 募集要項（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用の本エントリーでは、エントリーシート、自分史、録画、成績表（履修履歴データベース経由）の提出と、WEB適性検査・テストセンター（C-GAB）の受験が求められます。
          キャリア採用は、最終面接の合格後に「経歴確認並びに現職の方へのインタビュー」への協力を求めると書かれています。試用期間は6か月です。
        </p>

        <h2>キャリア採用35件の応募条件の集計</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">採用要件の書き方</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-left rounded-tr-lg">内容</th>
              </tr>
            </thead>
            <tbody>
              {JOB_STATS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.n}件</td>
                  <td className="p-3 text-text-secondary">{x.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※三井物産 募集ポジション（キャリア採用・2026年度第3クール）の{JOB_TOTAL}件を{CHECKED}に全件開き、採用要件（MUST）の記載を当サイトで分類。分類は重複せず、残りの求人は担当分野の業務経験やスキルを文章で求める書き方です。
        </p>
        <p className="mb-10">
          35件のうち、MUST に「◯年以上」と経験年数を明記していたのは2件だけでした。「現在の業界は不問です」「特になし」と書かれた求人は9件あり、業界をまたいだ転職も想定されています。
          多くの求人で TOEIC の目安（800点など）が示されていますが、求人には「※目安です。TOEICの取得は応募時に必須の条件ではございません」と書かれています。
          社会人経験が浅い人は、年数の条件がない求人のうち、担当分野に近い業務経験を求めるものを選ぶと応募しやすくなります。
        </p>

        <h2>新卒採用数・キャリア採用数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">期</th>
                <th className="p-3 text-right">新卒</th>
                <th className="p-3 text-right">キャリア</th>
                <th className="p-3 text-right rounded-tr-lg">キャリア採用比率</th>
              </tr>
            </thead>
            <tbody>
              {HIRE.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.newG}名</td>
                  <td className="p-3 text-right">{x.car}名</td>
                  <td className="p-3 text-right">{x.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※三井物産 人材マネジメント関連データ「採用人数」「キャリア採用比率」（単体・{CHECKED}確認）。新卒採用 募集要項では採用実績を「2026年度 129名」としており、人材データの26/3期（142名）とは年度の数え方が異なるとみられます。
        </p>
        <p className="mb-10">
          キャリア採用は年63〜92名で、採用全体に占める比率は32〜45%です。社員全体に占めるキャリア入社の比率は26/3期で14.5%（771名／5,333名）でした。
          新卒採用の採用予定人数は「110~140名程度」です。三井物産の年収や事業の概要は<Link href="/company/mitsui-bussan/" className={link}>三井物産への転職ガイド</Link>にまとめています。
        </p>

        <h2>第二新卒で三井物産を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "新卒採用ならインターンシップから応募する", d: "就労経験があっても新卒採用に応募でき、年齢制限もありません。ただしインターンシップが本選考に組み込まれているため、28卒の日程に合わせてインターンシップから参加する必要があります。" },
            { t: "キャリア採用なら年数の条件がない求人を探す", d: "35件のうち経験年数を明記した求人は2件です。業界不問の求人もあるため、自分の業務経験と担当分野が近い求人を探してください。" },
            { t: "応募の順番に注意する", d: "キャリア採用の応募資格には、2025・2026年度の採用選考で書類選考以降に不合格となっていないことが含まれます。新卒採用とキャリア採用のどちらから受けるかは、時期と条件を確かめてから決めてください。" },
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
          <li><Link href="/company/mitsui-bussan/" className={link}>三井物産への転職ガイド</Link></li>
          <li><Link href="/company/shosha-salary/" className={link}>商社の年収ランキング</Link></li>
          <li><Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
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
