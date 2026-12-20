import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/lycorp-dai2-shinsotsu/" },
  title: "LINEヤフー（旧ヤフー）に第二新卒で入れる？新卒採用は正社員経験なしが条件・中途求人119件の必須経験年数を集計【公式で確認】",
  description:
    "LINEヤフー（旧ヤフー）に第二新卒で応募する方法を公式採用ページで確認しました。新卒採用は正社員の就業経験がない人が対象です。第二新卒枠は「設けている場合がある」とされ、中途求人119件の必須経験年数を全件集計しました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "LINEヤフー（旧ヤフー）に第二新卒で入れる？新卒採用の条件と中途求人119件の経験年数",
    description: "新卒採用の応募資格、第二新卒枠についての公式FAQ、中途求人119件の必須経験年数の集計、中途採用比率を掲載しています。",
  },
};

const CHECKED = "2026年12月21日";
const link = "text-teal font-bold hover:underline";

// 中途採用 職種一覧の求人119件の「必要な経験/スキル」欄に書かれた最も長い年数
const YEARS = [
  { k: "1年以上", n: 1 },
  { k: "2年以上", n: 7 },
  { k: "3年以上", n: 36 },
  { k: "4年以上", n: 1 },
  { k: "5年以上", n: 20 },
  { k: "7年以上・10年以上", n: 2 },
  { k: "年数の記載なし（経験・スキルは記載）", n: 46 },
  { k: "「必要な経験/スキル」欄なし", n: 6 },
];
const TOTAL = YEARS.reduce((s, x) => s + x.n, 0);

const faq = [
  {
    q: "LINEヤフーに第二新卒の採用枠はありますか？",
    a: "採用FAQでは「就業後3年以内の方を対象とした第二新卒の採用枠を設けている場合があります」と回答しています。ただし2026年12月21日に確認した中途採用の求人119件には、「第二新卒」と書かれた求人はありませんでした。募集は時期によって変わるため、新卒採用・中途採用の求人情報を定期的に確認する必要があります。",
  },
  {
    q: "正社員として働いた経験があると新卒採用に応募できませんか？",
    a: "応募できません。新卒採用の応募資格は「正社員としての就業経験がない方」で、FAQでも「応募いただくことはできません。卒業後の正社員就業の経歴を踏まえ、中途採用でのご応募を検討ください」と回答しています。起業経験は、この条件に当てはまれば応募可能とされています。",
  },
  {
    q: "旧ヤフーの採用ページはどこにありますか？",
    a: "ヤフー株式会社は2023年10月にLINE株式会社などと合併し、LINEヤフー株式会社になりました。新卒・中途の採用情報はLINEヤフーの採用サイトに掲載されています。FAQの中途採用比率も、2023年度は旧LINE・旧ヤフーの値が別に示されています。",
  },
  {
    q: "中途採用に年齢や学歴の制限はありますか？",
    a: "採用FAQで「年齢による制限はありません」「（学歴は）いいえ、関係ありません」と回答しています。ただし中途採用は同時に複数の職種へ応募できず、1つのポジションに応募した場合でも書類選考の段階で募集中の全職種での可能性を検討するとされています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "LINEヤフー 採用FAQ（新卒の応募資格・第二新卒枠・中途採用比率）", url: "https://www.lycorp.co.jp/ja/recruit/faq/" },
  { label: "LINEヤフー 新卒採用 ビジネスコンサルタント（応募資格・給与）", url: "https://www.lycorp.co.jp/ja/recruit/newgrads/business-consultant/" },
  { label: "LINEヤフー 中途採用", url: "https://www.lycorp.co.jp/ja/recruit/career/" },
  { label: "LINEヤフー 中途採用 職種一覧", url: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/" },
];

export default function Page() {
  const shortN = YEARS[0].n + YEARS[1].n;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "LINEヤフーに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            LINEヤフー（旧ヤフー）に第二新卒で入れる？新卒採用は正社員経験なしが条件・中途求人119件の必須経験年数を集計【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "応募不可", l: "正社員の就業経験がある人の新卒採用への応募" },
              { v: "0件", l: `中途求人${TOTAL}件のうち「第二新卒」と書かれた求人` },
              { v: `${shortN}件`, l: "必須の経験が1〜2年以上の中途求人" },
              { v: "70%", l: "中途採用比率（2025年度・2026年12月18日公表）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            LINEヤフー（旧ヤフー）の新卒採用は<strong>「正社員としての就業経験がない方」が応募資格</strong>で、正社員として働いた人は中途採用での応募になります。
            採用FAQには<strong>「就業後3年以内の方を対象とした第二新卒の採用枠を設けている場合があります」</strong>とありますが、確認時点の中途求人{TOTAL}件に第二新卒の求人はありませんでした。
            中途求人は<strong>3年以上の経験を求めるものが中心</strong>で、1〜2年以上で応募できる求人は{shortN}件です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            LINEヤフーの採用FAQ・新卒採用ページ・中途採用の職種一覧は、いずれも{CHECKED}に確認しました。求人の掲載は随時変わります。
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
                <td className="p-3">既卒・正社員の就業経験なし（起業経験のみも含む）</td>
                <td className="p-3 font-bold text-navy">新卒採用</td>
                <td className="p-3 text-text-secondary">「2028年度に入社可能な方」「正社員としての就業経験がない方」。学歴・学部・学科不問</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">正社員として就業後3年以内</td>
                <td className="p-3 font-bold text-navy">第二新卒枠（設けている場合のみ）・中途採用</td>
                <td className="p-3 text-text-secondary">「第二新卒の採用枠を設けている場合があります」。確認時点の中途求人では0件</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">正社員経験がある</td>
                <td className="p-3 font-bold text-navy">中途採用</td>
                <td className="p-3 text-text-secondary">「卒業後の正社員就業の経歴を踏まえ、中途採用でのご応募を検討ください」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※LINEヤフー 採用FAQ・新卒採用 募集要項（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用の給与は職種で異なり、ビジネスコンサルタントは基準給与314,000円〜/月（35時間相当の固定時間外手当71,541円を含む）、標準年収4,710,000円〜です。
          中途採用には、通常の求人のほかに「オープンポジション」「リファラル採用」「タレントカムバック採用」の制度があります。
        </p>

        <h2>中途求人{TOTAL}件の必須経験年数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必要な経験の年数</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3 text-right">{x.n}件</td>
                  <td className="p-3 text-right">{Math.round((x.n / TOTAL) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※LINEヤフー 中途採用 職種一覧に掲載された求人{TOTAL}件（グループ会社の求人を一部含む）の詳細ページを{CHECKED}に開き、「必要な経験/スキル」欄に書かれた年数のうち最も長いものを当サイトで集計。「あると望ましい経験/スキル」の年数は含めていません。
        </p>
        <p className="mb-10">
          年数が書かれた求人では「3年以上」が{YEARS[2].n}件で最も多く、「5年以上」が{YEARS[4].n}件で続きます。
          1〜2年以上で応募できる{shortN}件は、ETL・データマートの開発・運用経験（1年以上）、ネイティブアプリ開発経験（2年以上）、TypeScriptでのアプリケーション開発経験（2年以上）、コンプライアンス・法務などの関連業務経験（2年以上）などです。
          年数の記載がない{YEARS[6].n}件も、職種ごとの実務経験やスキルを必須にしています。社会人経験の浅い人は、まず1〜2年以上の求人と、年数の記載がない求人の必須スキルを確かめてください。
        </p>

        <h2>中途採用比率</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-right">2023年度</th>
                <th className="p-3 text-right">2024年度</th>
                <th className="p-3 text-right rounded-tr-lg">2025年度</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">LINEヤフー</td><td className="p-3 text-right">95%</td><td className="p-3 text-right">58%</td><td className="p-3 text-right">70%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">旧LINE</td><td className="p-3 text-right">16%</td><td className="p-3 text-right">－</td><td className="p-3 text-right">－</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">旧ヤフー</td><td className="p-3 text-right">21%</td><td className="p-3 text-right">－</td><td className="p-3 text-right">－</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※LINEヤフー 採用FAQ「中途採用比率を教えてもらえますか。」（公表日：2026年12月18日・{CHECKED}確認）。</p>
        <p className="mb-10">
          合併後のLINEヤフーの中途採用比率は2024年度58%、2025年度70%で、採用の半数以上を中途採用が占めています。
          LINEヤフーの年収や事業の概要は<Link href="/company/line-yahoo/" className={link}>LINEヤフーへの転職ガイド</Link>にまとめています。
        </p>

        <h2>第二新卒でLINEヤフーを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "正社員経験の有無で応募先を決める", d: "正社員の就業経験がなければ新卒採用、あれば中途採用です。新卒採用には年齢・学歴の制限はありません。" },
            { t: "第二新卒枠の募集を確認する", d: "第二新卒枠は「設けている場合がある」とされています。確認時点では中途求人に第二新卒の求人はありませんでしたが、新卒・中途の求人情報を定期的に確認してください。" },
            { t: "経験年数の短い求人から探す", d: `中途求人${TOTAL}件のうち、必須の経験が1〜2年以上の求人は${shortN}件です。応募は1職種に絞る必要がありますが、書類選考では募集中の全職種での可能性を検討するとされています。` },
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
          <li><Link href="/company/line-yahoo/" className={link}>LINEヤフーへの転職ガイド</Link></li>
          <li><Link href="/knowledge/rakuten-dai2-shinsotsu/" className={link}>楽天に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mercari-dai2-shinsotsu/" className={link}>メルカリに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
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
