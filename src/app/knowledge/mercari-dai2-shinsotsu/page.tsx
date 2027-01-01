import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/mercari-dai2-shinsotsu/" },
  title: "メルカリに第二新卒で入れる？新卒採用は学生が対象・募集139件のうち第二新卒の参加を明記したのは1件【公式求人で確認】",
  description:
    "メルカリに第二新卒で応募する方法を、公式採用サイトと募集中の139件で確認しました。新卒採用の応募要件は学生で、第二新卒の参加を明記していたのは28卒向けソフトウェアエンジニアのインターンシップ1件でした。中途127件の経験年数の記載も集計しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "メルカリに第二新卒で入れる？募集139件を集計",
    description: "新卒採用の応募要件と、募集中139件のうち第二新卒が応募できる枠を公式求人で確認しました。",
  },
};

const CHECKED = "2026年12月20日";
const link = "text-teal font-bold hover:underline";

// メルカリ採用サイトの募集職種（Workable 掲載）139件を当サイトで分類
const TOTAL = 139;
const STUDENT = 12;
const MID = TOTAL - STUDENT; // 127
const YEARS = [
  { k: "本文で最も短い経験年数が1〜2年", n: 12 },
  { k: "本文で最も短い経験年数が3年以上", n: 64 },
  { k: "「◯年以上」の記載なし", n: 51 },
];

// 第14期 有価証券報告書（2026年6月30日現在・提出会社）S100Z2BE
const YUHO = { salary: 12325, age: 37.2, tenure: 4.5 };

const faq = [
  {
    q: "メルカリに第二新卒の採用枠はありますか？",
    a: `${CHECKED}時点の公式採用サイトに「第二新卒採用」という独立した枠はありません。募集中の${TOTAL}件のうち、第二新卒の参加を明記していたのは「Class of 2028, 28卒対象 / Software Engineer Internship - Mercari Group」の1件で、「他社で正社員としての就業経験があり、かつその経験が3年以内であれば、第二新卒として参加することができます」と書かれています。それ以外の職種では、中途採用の求人に応募することになります。`,
  },
  {
    q: "既卒でもメルカリの新卒採用に応募できますか？",
    a: "新卒採用ページの募集要項では、応募要件を「2028年4月以降に入社が可能な16歳以上の学生」としています。新卒向けのプレエントリーも「2027年4月以降に卒業・修了予定」の方を主な対象とし、中途採用に応募する方は募集職種から応募するよう案内しています。既卒者の扱いについて、新卒採用ページに個別の記載はありませんでした。",
  },
  {
    q: "メルカリの新卒の初任給はいくらですか？",
    a: "一律の金額は公表されていません。新卒採用のよくある質問では、オファー時の給与は一人ひとりの経験や能力に合わせて決め、一律のオファー金額は設けていないと回答しています。募集要項には「月給例）300,000円の場合：基本給221,965円＋45時間分の固定残業代78,035円」という新卒・中途共通の例が記載されています。",
  },
  {
    q: "メルカリの平均年収はいくらですか？",
    a: `第14期 有価証券報告書（2026年6月期）では、提出会社の平均年間給与は${YUHO.salary.toLocaleString("ja-JP")}千円、平均年齢${YUHO.age}歳、平均勤続年数${YUHO.tenure}年です。全社員の平均で、職種別や新卒・中途別の数値ではありません。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "メルカリ 採用情報 新卒採用（Students & New Graduates・募集要項・よくある質問）", url: "https://careers.mercari.com/new-graduates/" },
  { label: "メルカリ 採用情報 採用と選考（募集要項・よくある質問）", url: "https://careers.mercari.com/recruitment-selection/" },
  { label: "メルカリ 採用情報 募集中の職種", url: "https://careers.mercari.com/jobs/" },
  { label: "メルカリ Class of 2028, 28卒対象 / Software Engineer Internship - Mercari Group", url: "https://apply.workable.com/j/EC5A1078C4" },
  { label: "メルカリ プレエントリー / Pre Entry (NewGrads)", url: "https://apply.workable.com/j/A1AB519400" },
  { label: "EDINET メルカリ 第14期 有価証券報告書（2026年9月17日提出・S100Z2BE）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z2BE.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "メルカリに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            メルカリに第二新卒で入れる？新卒採用は学生が対象・募集139件のうち第二新卒の参加を明記したのは1件【公式求人で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "学生", l: "新卒採用の応募要件（2028年4月以降入社）" },
              { v: "1件", l: `第二新卒の参加を明記した募集（全${TOTAL}件中）` },
              { v: `${MID}件`, l: "中途・障がい者採用など学生向け以外の募集" },
              { v: "1,232万円", l: "平均年間給与（第14期 有価証券報告書）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            メルカリの公式採用サイトには、「第二新卒採用」という独立した募集枠はありません。新卒採用の応募要件は<strong>「2028年4月以降に入社が可能な16歳以上の学生」</strong>です。
            ただし、{CHECKED}時点で募集中の{TOTAL}件のうち、<strong>28卒向けソフトウェアエンジニアのインターンシップ1件は、正社員経験3年以内の人が第二新卒として参加できる</strong>と明記しています。
            それ以外の職種では中途採用の求人に応募することになり、中途の求人の多くは実務経験を条件にしています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            メルカリの採用サイトと、採用サイトから応募先として案内されている募集{TOTAL}件の募集要項を、{CHECKED}に当サイトで確認しました。募集は随時変わります。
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
                <td className="p-3">在学中で、2028年4月以降に入社できる</td>
                <td className="p-3 font-bold text-navy">新卒採用（インターン経由が多い）</td>
                <td className="p-3 text-text-secondary">「2028年4月以降に入社が可能な16歳以上の学生」。入社時期は毎年4月・10月</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">正社員経験が3年以内で、ソフトウェアエンジニア志望</td>
                <td className="p-3 font-bold text-navy">28卒対象 ソフトウェアエンジニア インターンシップ</td>
                <td className="p-3 text-text-secondary">「他社で正社員としての就業経験があり、かつその経験が3年以内であれば、第二新卒として参加することができます」。応募締切は2026年12月31日 23:59と記載されています（2027年1月1日時点で、求人ページは公開されたままです）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">上記以外（社会人経験がある）</td>
                <td className="p-3 font-bold text-navy">中途採用の各求人</td>
                <td className="p-3 text-text-secondary">応募要件は「各採用ポジションによる」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※メルカリ 採用情報 新卒採用・採用と選考、各募集要項（{CHECKED}確認）。
        </p>
        <p className="mb-10">
          新卒採用ページでは、メルカリの新卒採用は中途採用と同様に即戦力の人材を採用していること、インターンシップを経て本採用に進むケースが多いことが説明されています。
          第二新卒の参加を明記したインターンシップは、週20時間以上・約2〜3か月が目安で、勤務地は日本（リモートまたは六本木オフィス）です。
          正社員として働きながら参加できるかは募集要項に書かれていないため、応募前に採用担当へ確認するのが確実です。
        </p>

        <h2>募集中139件の内訳</h2>
        <p className="mb-4">
          {CHECKED}時点で採用サイトの「募集中の職種」から応募先として案内されている{TOTAL}件の募集要項を当サイトで全件取得し、分類しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right rounded-tr-lg">件数</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["学生向け（28卒対象のインターンシップ・新卒採用・学生向けイベント・新卒プレエントリー）", `${STUDENT}件`],
                ["　うち第二新卒の参加を明記", "1件"],
                ["学生向け以外（中途・障がい者採用など）", `${MID}件`],
                ["　うち求人名に Senior・Lead・Manager・Head・Director など上位職の語を含む", "55件"],
                ["　うち障がい者雇用の求人", "5件"],
                ["　うち契約社員", "4件"],
                ["合計", `${TOTAL}件`],
              ].map(([k, v]) => (
                <tr key={k} className="border-b border-gray-100">
                  <td className="p-3">{k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※メルカリの募集要項（Workable 掲載・{CHECKED}取得・当サイト集計）。勤務国は139件とも日本でした。学生向けは、求人名に「28卒」「Class of 2028」「Internship」「インターン」「学生対象」「NewGrads」を含むものとして数えました。
        </p>

        <h2>中途127件の経験年数の記載</h2>
        <p className="mb-4">
          学生向け以外の{MID}件について、募集要項の本文に出てくる「◯年以上」「◯+ years」の記載を抜き出し、求人ごとに最も短い年数で分類しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">本文の記載</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.n}件</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.n / MID) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※当サイトによる機械的な抜き出しです。1つの求人に複数の年数がある場合は最も短いものを採っているため、「1〜2年」の12件にもシニア職で特定スキルの経験を1年以上求める求人などが含まれます。「歓迎条件」の年数も含みます。目安としてご覧ください。
        </p>
        <p className="mb-10">
          年数の記載がある76件のうち64件は、最も短い年数でも3年以上でした。年数の記載がない51件も、特定分野の実務経験やスキルを必須としている求人が中心です。
          1〜2年の記載がある12件には、人事（HR Business Partner、人事経験2年以上）、経営企画（予算管理などの実務経験 目安2年以上）、情報セキュリティ（1〜2年以上目安）などがあり、社会人経験が数年ある第二新卒であれば検討できる求人も含まれています。
        </p>

        <h2>給与と選考</h2>
        <p className="mb-4">
          新卒・中途の正社員の募集要項には、「月給例）300,000円の場合：基本給221,965円＋45時間分の固定残業代78,035円」という採用時の給与の例が記載されています。
          新卒採用でも一律のオファー金額は設けず、一人ひとりの経験や能力に合わせて決めると説明されています。昇給は中途の募集要項で年2回（4月・10月）、賞与は年2回（3月・9月）です。
        </p>
        <p className="mb-4">
          中途採用の選考は「応募→書類選考→技術課題（一部職種のみ）→面接（複数回）→オファー」の順で、原則オンラインです。面接では過去の行動を掘り下げる「STAR」の手法を使うと採用サイトに書かれています。
          同じポジションへの再応募は前回から1年以上（インターンシップ選考は半年以上）あける必要があります。
        </p>
        <p className="mb-10">
          第14期 有価証券報告書（2026年6月期）では、提出会社の平均年間給与は{YUHO.salary.toLocaleString("ja-JP")}千円、平均年齢{YUHO.age}歳、平均勤続年数{YUHO.tenure}年です。
          中途採用の選考の詳しい流れは<Link href="/company/mercari/" className={link}>メルカリへの転職ページ</Link>にまとめています。
        </p>

        <h2>第二新卒でメルカリを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "エンジニア志望なら28卒向けインターンシップの条件を確認する", d: "正社員経験3年以内であれば第二新卒として参加できると明記されています。入社時期は2027年10月または2028年4月です。応募締切は2026年12月31日と記載されています。2027年1月1日時点で求人ページは公開されたままのため、受付の状況は公式サイトでご確認ください。" },
            { t: "経験年数の短い中途求人を探す", d: "中途127件のうち、本文で最も短い経験年数が1〜2年の求人は12件でした。人事・経営企画・情報セキュリティなど、前職で同じ領域の実務経験がある人向けです。" },
            { t: "アウトプットを用意する", d: "新卒採用ページでは、ブログやGitHub、研究内容、作品などのアウトプットを書類に添付するよう求めています。中途でも、関わったプロジェクトでの役割と成果を定量的に書くことが勧められています。" },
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
          <li><Link href="/company/mercari/" className={link}>メルカリに転職するには？年収・面接対策</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/rakuten-dai2-shinsotsu/" className={link}>楽天に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dena-dai2-shinsotsu/" className={link}>DeNAに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/benesse-dai2-shinsotsu/" className={link}>ベネッセに第二新卒で入れるか</Link></li>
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
