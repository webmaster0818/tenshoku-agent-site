import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nissay-dai2-shinsotsu/" },
  title: "日本生命に第二新卒で入れる？「1社経験・社会人3〜5年目」が条件の第二新卒求人5件を公開中【公式求人で確認】",
  description:
    "日本生命の第二新卒採用を公式の求人一覧で確認しました。キャリア採用99件のうち第二新卒の求人は5件で、応募条件は「1社経験かつ社会人年次3年目〜5年目」です。職種別の必須要件、新卒採用の卒業年の条件、中途採用比率を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "日本生命に第二新卒で入れる？第二新卒求人5件の必須要件を公式で確認",
    description: "第二新卒求人5件の必須要件、新卒採用の応募資格、中途採用比率とキャリア採用実績を掲載しています。",
  },
};

const CHECKED = "2026年12月21日";
const link = "text-teal font-bold hover:underline";

// HRMOS 日本生命 求人一覧「第二新卒 (5)」の各求人の必須要件
const JOBS = [
  { t: "オープンポジション", id: "98001", place: "東京本部・本店（大阪）", req: "1社経験かつ社会人年次3年目〜5年目のみ（「今までのご経験は問いません」）" },
  { t: "IT戦略/社内SE/DX推進（全国・グローバル型）", id: "98002", place: "東京本部・大阪", req: "大規模システムのPMO・PM・PL経験＋1社経験かつ3〜5年目" },
  { t: "IT戦略/社内SE/DX推進（東京・エリア型）", id: "98004", place: "東京", req: "IT/システム関連の業務経験（企画・PM・開発・コンサルティング等）＋1社経験かつ3〜5年目" },
  { t: "IT戦略/社内SE/DX推進（大阪・エリア型）", id: "98005", place: "大阪（将来は近畿圏内）", req: "IT/システム関連の業務経験（企画・PM・開発・コンサルティング等）＋1社経験かつ3〜5年目" },
  { t: "資産運用部門", id: "98009", place: "東京本部", req: "証券アナリスト1次試験合格または運用業務の経験＋1社経験かつ3〜5年目" },
];

const faq = [
  {
    q: "日本生命に第二新卒の採用枠はありますか？",
    a: "あります。2026年12月21日に確認した日本生命のキャリア採用求人一覧（HRMOS）では、全99件のうち「第二新卒」の求人が5件（オープンポジション、IT戦略/社内SE/DX推進3件、資産運用部門）掲載されていました。",
  },
  {
    q: "社会人1〜2年目でも第二新卒の求人に応募できますか？",
    a: "第二新卒の求人5件の必須要件は、いずれも「ご応募時点で1社経験かつ社会人年次3年目～5年目の方」です。社会人1〜2年目の人や、すでに2社以上で働いた人は、この条件に当てはまりません。",
  },
  {
    q: "第二新卒のオープンポジションは未経験でも応募できますか？",
    a: "オープンポジションの必須要件は「1社経験かつ社会人年次3年目～5年目」だけで、求人には「今までのご経験は問いませんので、ご応募お待ちしております」と書かれています。IT戦略と資産運用部門の求人は、それぞれIT関連の業務経験、証券アナリスト1次試験合格または運用業務の経験が必須です。",
  },
  {
    q: "既卒で就職していない場合は新卒採用に応募できますか？",
    a: "2027年卒向けの総合基幹職・営業総合基幹職の応募資格は「国内外の４年制大学または大学院を2023年４月から2027年３月までに卒業・修了（見込み）の方」です。卒業時期が範囲内であれば既卒も対象と読めますが、就業経験がある場合の扱いは募集要項とFAQに書かれていないため、採用担当への確認が必要です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "日本生命 キャリア採用 求人一覧（HRMOS）", url: "https://hrmos.co/pages/nissay/jobs" },
  { label: "日本生命【第二新卒】オープンポジション（HRMOS）", url: "https://hrmos.co/pages/nissay/jobs/98001" },
  { label: "日本生命【第二新卒】IT戦略/社内SE/DX推進（全国・グローバル型）（HRMOS）", url: "https://hrmos.co/pages/nissay/jobs/98002" },
  { label: "日本生命【第二新卒】資産運用部門（HRMOS）", url: "https://hrmos.co/pages/nissay/jobs/98009" },
  { label: "日本生命 新卒採用 総合基幹職 募集要項", url: "https://www.nissay-saiyo.com/data/recruit/core_sogo.html" },
  { label: "日本生命 採用 よくあるご質問", url: "https://www.nissay-saiyo.com/faq/qa/" },
  { label: "日本生命 中途採用比率（2026年8月3日公表）", url: "https://www.nissay.co.jp/kaisha/saiyo/chuto/" },
  { label: "日本生命 ディスクロージャー誌2026「価値創造を支える基盤」（キャリア採用実績）", url: "https://www.nissay.co.jp/assets/kaisha/annai/gyoseki/2026/disc2026-3.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "日本生命に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            日本生命に第二新卒で入れる？「1社経験・社会人3〜5年目」が条件の第二新卒求人5件を公開中【公式求人で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${JOBS.length}件`, l: "第二新卒の求人（キャリア採用99件中）" },
              { v: "社会人3〜5年目", l: "第二新卒求人の必須要件（1社経験であること）" },
              { v: "90%", l: "中途採用比率（2025年度実績・2026年8月公表）" },
              { v: "63名", l: "キャリア採用実績（2025年度入社）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            日本生命は、キャリア採用の求人一覧で<strong>「第二新卒」の求人を5件</strong>公開しています。
            応募条件は5件とも<strong>「ご応募時点で1社経験かつ社会人年次3年目～5年目の方」</strong>で、社会人1〜2年目の人は対象外です。
            <strong>オープンポジションは職務経験を問わない</strong>一方、IT戦略と資産運用部門の求人は職種に関連する経験や資格が必須です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            日本生命のキャリア採用求人一覧（HRMOS）・新卒採用の募集要項・中途採用比率のページ・ディスクロージャー誌は、いずれも{CHECKED}に確認しました。求人の掲載は随時変わります。
          </p>
        </div>

        <h2>第二新卒の求人5件の必須要件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人</th>
                <th className="p-3 text-left">勤務地</th>
                <th className="p-3 text-left rounded-tr-lg">必須要件（要約）</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.id} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.t}</td>
                  <td className="p-3">{x.place}</td>
                  <td className="p-3 text-text-secondary">{x.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※日本生命 キャリア採用求人一覧（HRMOS）の「第二新卒 (5)」に分類された各求人の応募資格を当サイトで要約（{CHECKED}確認）。給与はいずれも「応相談」です。
        </p>
        <p className="mb-10">
          5件のうち、職務経験の条件がないのはオープンポジションだけです。オープンポジションの求人には「今までのご経験は問いませんので、ご応募お待ちしております」と書かれ、年間休日120日・フレックス勤務可・試用期間3か月の条件が示されています。
          IT戦略の求人は、全国・グローバル型が大規模システムのPMO・PM・PL経験、東京・大阪のエリア型がIT/システム関連の業務経験を必須にしており、型によって求める経験の水準が異なります。
          資産運用部門は、証券アナリスト1次試験合格か運用業務の経験が必要です。
        </p>

        <h2>社会人年次ごとの応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募できる区分</th>
                <th className="p-3 text-left rounded-tr-lg">根拠</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">2023年4月以降に卒業・就業経験なし</td>
                <td className="p-3 font-bold text-navy">新卒採用（2027年卒の募集）</td>
                <td className="p-3 text-text-secondary">応募資格は2023年4月〜2027年3月の卒業・修了</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">社会人1〜2年目</td>
                <td className="p-3 font-bold text-navy">第二新卒求人は対象外</td>
                <td className="p-3 text-text-secondary">第二新卒求人は社会人年次3年目〜5年目が条件。新卒採用で応募できるかは公式に記載なし</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">1社目で社会人3〜5年目</td>
                <td className="p-3 font-bold text-navy">第二新卒求人（5件）</td>
                <td className="p-3 text-text-secondary">「ご応募時点で1社経験かつ社会人年次3年目～5年目の方」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">2社以上の経験がある・6年目以降</td>
                <td className="p-3 font-bold text-navy">一般のキャリア採用</td>
                <td className="p-3 text-text-secondary">求人ごとの必須要件を満たす必要あり。FAQでは異業種からの転職も「可能です」と回答</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※日本生命 新卒採用 総合基幹職 募集要項、キャリア採用求人一覧（HRMOS）、採用 よくあるご質問（{CHECKED}確認）。</p>
        <p className="mb-10">
          第二新卒の求人は、社会人年次3〜5年目という幅で募集しています。他社の第二新卒採用で多い「卒業後3年以内」より後ろにずれており、1社目で3年以上働いた人が主な対象です。
          キャリア採用は通年募集で、FAQでは「内定後、２～３カ月程でご入社されるケースが多いです」と回答しています。
          選考はエントリー、書類選考、複数回の面接、WEBテストまたは筆記試験を経て内定となります。
        </p>

        <h2>中途採用比率とキャリア採用実績</h2>
        <p className="mb-4">
          日本生命が公表している中途採用比率（実績）は、2023年度91%・2024年度91%・2025年度90%（2026年8月3日公表）です。
          ただし、この比率がどの職員を対象にしているかはページに書かれていないため、全国の営業職員の採用を含むかどうかは当サイトでは確認できていません。
        </p>
        <p className="mb-10">
          ディスクロージャー誌2026では、2025年度のキャリア採用実績を63名（2025年4月2日〜2026年4月1日の入社者）としています。注記には「別途、全国の支社等において、各地域で長く活躍することを想定した経験者採用にも取り組み」とあり、本社部門の専門人材の採用と、支社での経験者採用は別に数えられています。
          保険会社各社の年収は<Link href="/company/kinyu-salary/" className={link}>金融業界の年収ランキング</Link>で比較できます。
        </p>

        <h2>第二新卒で日本生命を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "社会人年次と在籍社数を確かめる", d: "第二新卒求人は「1社経験かつ社会人年次3年目～5年目」が条件です。応募時点で条件を満たしているかを先に確認してください。" },
            { t: "経験に合う求人を選ぶ", d: "職務経験を問わないのはオープンポジションだけです。IT・資産運用の経験や資格があれば、職種別の求人のほうが配属の希望を伝えやすくなります。" },
            { t: "1〜2年目なら3年目を待つか新卒採用の条件を確認する", d: "社会人1〜2年目は第二新卒求人の対象外です。卒業時期が新卒採用の範囲内であれば、就業経験がある場合の扱いを採用担当に確認してください。" },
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
          <li><Link href="/company/kinyu-salary/" className={link}>金融業界の年収ランキング</Link></li>
          <li><Link href="/knowledge/orix-dai2-shinsotsu/" className={link}>オリックスに第二新卒で入れるか</Link></li>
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
