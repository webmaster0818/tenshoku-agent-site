import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nintendo-dai2-shinsotsu/" },
  title: "任天堂に第二新卒で入れる？新卒採用は「既卒者・第二新卒でも応募できる」（2025年4月以降の卒業が条件）・キャリア採用は実務経験が必須【公式採用ページで確認】",
  description:
    "任天堂に第二新卒で応募できるかを、公式の新卒採用・キャリア採用ページと有価証券報告書で確認しました。新卒採用は2025年4月〜2028年3月に卒業した人なら就労経験を問わず応募できます。キャリア採用124件の必須経験、キャリア採用比率、平均年間給与約982万円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "任天堂に第二新卒で入れる？新卒採用・キャリア採用の条件を公式採用ページで確認",
    description: "新卒採用は既卒者・第二新卒も応募できます（卒業時期の条件あり）。キャリア採用の必須経験も掲載しています。",
  },
};

const CHECKED = "2026年12月7日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";

// 任天堂 第86期 有価証券報告書（2026年3月31日現在・提出会社）
const YUHO = { employees: 3084, age: 40.5, tenure: 14.6, salary: 9824708 };

// 任天堂 採用情報「正規雇用労働者のキャリア採用比率」
const CAREER_RATIO = [
  { y: "2023年度", v: 34 },
  { y: "2024年度", v: 45 },
  { y: "2025年度", v: 34 },
];

// 任天堂 新卒採用 募集要項「新卒採用実績」（人）
const NEWGRAD = [
  { y: "2022年", tech: 93, office: 23, senmon: 5, total: 121 },
  { y: "2023年", tech: 95, office: 27, senmon: 8, total: 130 },
  { y: "2024年", tech: 77, office: 25, senmon: 6, total: 108 },
  { y: "2025年", tech: 82, office: 24, senmon: 7, total: 113 },
  { y: "2026年", tech: 86, office: 29, senmon: 4, total: 119 },
];

// キャリア採用 募集職種（公式の募集一覧データ・2026年12月7日時点）
const CATS = [
  { k: "ソフトウェアエンジニア", v: 38 },
  { k: "コーポレートIT", v: 24 },
  { k: "デザイナー", v: 15 },
  { k: "コーポレートスタッフ", v: 11 },
  { k: "プランナー／ディレクター／プロダクトマネージャー", v: 10 },
  { k: "ウェブサイト企画・制作・運営", v: 8 },
  { k: "マーケティング／プロモーション／ブランディング", v: 7 },
  { k: "プロジェクトマネージャー／コーディネーター", v: 6 },
  { k: "ハードウェアエンジニア", v: 3 },
  { k: "サウンドクリエイター", v: 2 },
];
const CAREER_TOTAL = 124;

const JOBS = [
  { job: "キャラクターデザイナー", req: "3DCGモデル制作・実装、または3DCGアニメーション制作・実装の業務経験3年以上" },
  { job: "Webデザイナー（企業情報）", req: "Webデザイナーの実務経験3年以上" },
  { job: "ハードウェア生産ITシステムエンジニア", req: "Java または Python を用いたWebアプリケーションの設計・開発経験（3年以上）" },
  { job: "QAエンジニア（ネットワークサービス）", req: "プログラミングの経験（Java、Ruby、Python、JavaScriptなど・年数の記載なし）" },
  { job: "グローバルローカライズコーディネーター", req: "日本語・英語での調整力（日本語能力試験N1相当・TOEIC900点相当）" },
];

const faq = [
  {
    q: "任天堂は第二新卒でも応募できますか？",
    a: "新卒採用で応募できます。新卒採用のQ&Aに「既卒者・第二新卒でも応募できますか？」という質問があり、「ご応募いただけます。就労経験の有無は問いません。」と回答されています。2028年度入社の募集対象は、2025年4月から2028年3月の間に学校を卒業し、2028年4月1日に入社できる方です。",
  },
  {
    q: "2025年3月以前に卒業した場合はどうなりますか？",
    a: "2028年度入社の新卒採用の募集対象は「2025年4月から2028年3月の間に学校を卒業し」た方のため、それより前に卒業した方は新卒採用の対象外です。この場合はキャリア採用への応募になり、募集ごとの必須条件（実務経験など）を満たす必要があります。",
  },
  {
    q: "任天堂のキャリア採用に第二新卒向けの枠はありますか？",
    a: `${CHECKED}時点で、キャリア採用の募集一覧（${CAREER_TOTAL}件）に第二新卒・未経験者向けと明記された募集は見当たりませんでした。キャリア採用のQ&Aでは、資格・年齢の制限は特に設けていないものの、応募職種に応じて職務経歴・専門性などを考慮して総合的に判断するとされています。`,
  },
  {
    q: "任天堂の新卒の初任給と年収はいくらですか？",
    a: "2026年4月実績の初任給は、大学卒306,300円、大学院修士卒317,100円、大学院博士卒334,300円、高専・短大・専門卒293,000円です。募集要項の年収例では、大学卒で入社1年目580万円、2年目690万円とされています（賞与・時間外手当などを含む）。",
  },
  {
    q: "任天堂の平均年収はいくらですか？",
    a: `任天堂の第86期 有価証券報告書（2026年3月31日現在）では、提出会社の平均年間給与は${YUHO.salary.toLocaleString("ja-JP")}円（平均年齢${YUHO.age}歳・平均勤続年数${YUHO.tenure}年・${YUHO.employees.toLocaleString("ja-JP")}人）です。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "任天堂 新卒採用 募集要項（募集対象・初任給・年収例・新卒採用実績）", url: "https://www.nintendo.co.jp/jobs/recruit/requirements/index.html" },
  { label: "任天堂 新卒採用 Q&A（既卒者・第二新卒の応募）", url: "https://www.nintendo.co.jp/jobs/recruit/q_and_a/index.html" },
  { label: "任天堂 キャリア採用 募集職種一覧", url: "https://www.nintendo.co.jp/jobs/career/index.html" },
  { label: "任天堂 キャリア採用 選考プロセス", url: "https://www.nintendo.co.jp/jobs/career/process/index.html" },
  { label: "任天堂 キャリア採用 Q&A", url: "https://www.nintendo.co.jp/jobs/career/q_and_a/index.html" },
  { label: "任天堂 採用情報 働く環境（正規雇用労働者のキャリア採用比率）", url: "https://www.nintendo.co.jp/jobs/environment/index.html" },
  { label: "任天堂 サステナビリティ ESGデータ（新入社員数・離職率）", url: "https://www.nintendo.co.jp/sustainability/esg_data/index.html" },
  { label: "EDINET 任天堂 第86期 有価証券報告書（S100Y9NX）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Y9NX.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "任天堂に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            任天堂に第二新卒で入れる？新卒採用は「既卒者・第二新卒でも応募できる」（2025年4月以降の卒業が条件）・キャリア採用は実務経験が必須【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "応募できる", l: "新卒採用への既卒者・第二新卒の応募（新卒採用Q&A）" },
              { v: "2025年4月〜", l: "2028年度入社の新卒採用の卒業時期の条件（〜2028年3月）" },
              { v: `${CAREER_RATIO[2].v}%`, l: "正規雇用労働者のキャリア採用比率（2025年度）" },
              { v: `${Math.round(YUHO.salary / 10000)}万円`, l: "平均年間給与（有価証券報告書・提出会社）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            任天堂は、<strong>新卒採用で既卒者・第二新卒の応募を受け付けており、就労経験の有無は問わない</strong>と公式のQ&amp;Aで回答しています。ただし2028年度入社の募集対象は「2025年4月から2028年3月の間に学校を卒業し、2028年4月1日の入社が可能な方」で、卒業時期の条件があります。
            それより前に卒業した方はキャリア採用への応募になり、{CHECKED}時点の募集（{CAREER_TOTAL}件）は職種ごとの実務経験が必須で、第二新卒・未経験者向けと明記された募集は見当たりませんでした。
          </p>
          <p className="text-xs text-text-muted mt-3">
            任天堂の採用サイト・ESGデータ・有価証券報告書は、いずれも{CHECKED}に確認しました。募集職種と応募条件は随時変わります。
          </p>
        </div>

        <h2>卒業時期と経験で決まる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">2025年4月〜2028年3月に卒業（就職していても可）</td>
                <td className="p-3 font-bold text-navy">新卒採用（2028年度入社）</td>
                <td className="p-3 text-text-secondary">「※ 就労経験の有無は問いません。」（募集要項）「ご応募いただけます。」（Q&amp;A）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">2025年3月以前に卒業し、職種の実務経験がある</td>
                <td className="p-3 font-bold text-navy">キャリア採用（職種別）</td>
                <td className="p-3 text-text-secondary">募集ごとに必須の実務経験・能力を記載</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">現在、任天堂グループに在籍している</td>
                <td className="p-3 font-bold text-navy">キャリア採用の対象外</td>
                <td className="p-3 text-text-secondary">「※現在任天堂グループに在籍中の方のご応募はご遠慮ください。」（募集職種一覧）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※任天堂 新卒採用 募集要項・Q&amp;A、キャリア採用 募集職種一覧（{CHECKED}確認）。新卒採用の最終学歴は、高等専門学校・専門学校・短期大学・大学・大学院のいずれかの卒業が対象です。新卒採用のQ&amp;Aでは「年齢による応募制限は設けていません」とも回答されています。
        </p>
        <p className="mb-10">
          新卒採用の初任給（2026年4月実績）は大学卒306,300円・大学院修士卒317,100円で、年収例は大学卒で入社1年目580万円・2年目690万円です。
          卒業後すぐに別の会社に就職した方でも、卒業時期が条件の範囲内であれば新卒と同じ選考を受けられます。社会人1〜3年目の方にとっては、キャリア採用よりも条件を満たしやすい応募区分です。
        </p>

        <h2>新卒採用の実績人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">入社年</th>
                <th className={th}>大学・大学院（技術）</th>
                <th className={th}>大学・大学院（事務）</th>
                <th className={th}>高専・専門（技術）</th>
                <th className="p-3 text-right rounded-tr-lg">合計</th>
              </tr>
            </thead>
            <tbody>
              {NEWGRAD.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.tech}人</td>
                  <td className="p-3 text-right">{x.office}人</td>
                  <td className="p-3 text-right">{x.senmon}人</td>
                  <td className="p-3 text-right font-bold">{x.total}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※任天堂 新卒採用 募集要項「新卒採用実績」（{CHECKED}確認）。技術には理工系・デザイン系・サウンド系・制作企画系の職種が含まれます。新卒採用実績のうち既卒者・第二新卒の人数は公表されていません。
        </p>

        <h2>キャリア採用の募集と必須経験</h2>
        <p className="mb-4">{CHECKED}時点で、キャリア採用の募集は{CAREER_TOTAL}件（勤務地：京都102件・東京22件）でした。職種の区分ごとの件数は次のとおりです。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種の区分</th>
                <th className="p-3 text-right rounded-tr-lg">募集件数</th>
              </tr>
            </thead>
            <tbody>
              {CATS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v}件</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-6">※任天堂 キャリア採用 募集職種一覧の掲載データを当サイトで集計（{CHECKED}）。</p>
        <p className="mb-4">掲載中の募集のうち、必須の経験年数や条件が明記されているものの例です。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left rounded-tr-lg">必須条件の記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.job} className="border-b border-gray-100">
                  <td className="p-3">{x.job}</td>
                  <td className="p-3">{x.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※任天堂 キャリア採用 各募集要項（{CHECKED}確認）。募集は随時変わります。</p>
        <p className="mb-10">
          選考は、Web応募 → 作品選考（職種により実施） → 面接（複数回） → 内定の流れで、応募から内定まで2〜3か月程度とされています。
          キャリア採用のQ&amp;Aでは「必ずしもゲーム業界で働いた経験のある方のみを求めておりません」とされており、異業種での経験も評価の対象になります。一度不合格になった場合、1年以内の応募は控えるよう案内されています。
        </p>

        <h2>キャリア採用比率と社員データ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right rounded-tr-lg">正規雇用労働者のキャリア採用比率</th>
              </tr>
            </thead>
            <tbody>
              {CAREER_RATIO.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.v}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※任天堂 採用情報 働く環境（{CHECKED}確認）。年度は4月〜翌年3月です。</p>
        <p className="mb-10">
          正社員の採用の3分の1以上がキャリア採用で、2024年度は45%でした。有価証券報告書（2026年3月31日現在）の提出会社の従業員数は{YUHO.employees.toLocaleString("ja-JP")}人、平均年齢{YUHO.age}歳、平均勤続年数{YUHO.tenure}年、平均年間給与{YUHO.salary.toLocaleString("ja-JP")}円です。
          ESGデータ（2025年4月〜2026年3月・任天堂（日本））では、新入社員（正社員）は168人、離職率は2.3%と公表されています。
        </p>

        <h2>第二新卒で任天堂を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "卒業時期が条件に入るかを最初に確認する", d: "2028年度入社の新卒採用は、2025年4月から2028年3月の間に卒業した方が対象です。条件に入る場合は、在職中でも新卒採用に応募できます。エントリーシートの受付時期は職種ごとに決まっているため、募集要項で確認します。" },
            { t: "条件に入らなければキャリア採用の必須経験と照らし合わせる", d: "キャリア採用は3年以上の実務経験を求める募集が多く、社会人経験が短いうちは応募できる募集が限られます。今の仕事で積める経験（開発言語・制作ツール・業務領域）が、どの募集の必須条件に近いかを確認しておくと準備が進めやすくなります。" },
            { t: "勤務地と出社の条件も確認する", d: "キャリア採用の募集の8割以上は京都勤務です。新卒採用の募集要項では、業務の特性上、対面でのコミュニケーションを重視しており原則として出社勤務とされています。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          任天堂の中途採用の選考と面接は<Link href="/company/nintendo/" className={link}>任天堂の中途採用の選考フロー・面接</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/nintendo/" className={link}>任天堂の中途採用の選考フロー・面接</Link></li>
          <li><Link href="/knowledge/dentsu-dai2-shinsotsu/" className={link}>電通に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/sony-dai2-shinsotsu/" className={link}>ソニーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/cygames-dai2-shinsotsu/" className={link}>Cygamesに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/capcom-shoninkyu/" className={link}>カプコンの初任給</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/designer-agent/" className={link}>デザイナーの転職エージェント</Link></li>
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
